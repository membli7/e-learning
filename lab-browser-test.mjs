import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { experiments, reductions } from "./public/experiments.js";
import assert from "node:assert/strict";
process.env.PORT = "34584";
process.env.HOST = "127.0.0.1";
process.env.DB_PATH = ":memory:";
process.env.DEMO = "1";
await import("./server.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const p = await b.newPage({ viewport: { width: 1340, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
try {
  p.setDefaultTimeout(4000);
  await p.goto("http://127.0.0.1:34584/#lab", { waitUntil: "networkidle" });
  assert.equal(await p.innerText("h1"), "Hypothesis Lab");
  await p.waitForSelector(".labcard");
  if (process.env.LAB_SCREENSHOTS)
    await p.screenshot({ path: "test-output/catalog.png" });
  for (const method of [
    "Hands-on",
    "Model activity",
    "Records & analysis",
    "Computation",
    "Simulation",
    "Practice dataset",
    "Raw readings",
  ]) {
    await p.selectOption("#kind", method);
    const matching = experiments.filter((e) =>
      method === "Raw readings"
        ? reductions[e.id]
        : method === "Practice dataset"
          ? e.example
          : method === "Simulation"
            ? e.run && e.subject !== "Computation"
            : e.format === method,
    );
    assert.equal(await p.locator(".labcard").count(), matching.length, method);
    if (method === "Hands-on")
      for (const subject of ["Physics", "Chemistry", "Biology"])
        assert(matching.some((e) => e.subject === subject));
  }
  await p.selectOption("#kind", "All methods");
  const count = await p.evaluate(async () => {
    const wait = async (s) => {
      for (let i = 0; i < 150; i++) {
        if (document.querySelector(s)) return;
        await new Promise((r) => setTimeout(r, 10));
      }
      throw Error(s);
    };
    const ids = Array.from(document.querySelectorAll(".labcard")).map(
      (b) => b.dataset.open,
    );
    let n = 0;
    for (const id of ids) {
      document.querySelector('[data-open="' + id + '"]').click();
      await wait("#catalog");
      if (
        !document.querySelector(".refs a") ||
        (!document.querySelector(".practiceSet") &&
          document.querySelector("#mode").options.length === 1 &&
          document.querySelector("#mode").value !== "Computation")
      )
        throw Error(id);
      if (document.querySelector("#mode").value === "Measured") {
        const input = (id, v) => {
          const el = document.getElementById(id);
          el.value = v;
          el.dispatchEvent(new Event("input"));
        };
        input("hypothesis", "Compare settings");
        input("series", "Benchmark");
        input("x", 1);
        input("y", 2);
        document.querySelector("#recordLab").click();
        await wait("[data-remove]");
        if (
          !document.querySelector("#readings").textContent.includes("Benchmark")
        )
          throw Error(id);
      }
      if (document.querySelector("#mode").options.length === 2) {
        document.querySelector("#mode").value = "Simulation";
        document.querySelector("#mode").onchange();
      }
      if (document.querySelector("#mode").value !== "Measured") {
        document.querySelector("#hypothesis").value = "testing";
        document.querySelector("#hypothesis").oninput();
        document.querySelector("#recordLab").click();
        await wait("[data-remove]");
        if (!document.querySelector("#latest").textContent) throw Error(id);
      }
      document.querySelector("#catalog").click();
      n++;
    }
    return n;
  });
  assert.equal(count, experiments.length);
  console.log(count, "notebooks opened");
  for (const [id, axis, raw, expected] of [
    ["density", "x", [20, 32], 12],
    ["pendulum", "y", [15, 10], 1.5],
    ["osmosis", "y", [8, 7], -12.5],
    ["titration", "y", [1.2, 21.2], 20],
  ]) {
    await p.click('[data-open="' + id + '"]');
    await p.check("#pair");
    await p.fill(axis === "x" ? "#y" : "#x", "3");
    await p.fill("#series", "Field");
    await p.fill("#raw0", String(raw[0]));
    await p.fill("#raw1", String(raw[1]));
    assert.equal(Number(await p.inputValue("#" + axis)), expected);
    await p.click("#recordLab");
    await p.waitForFunction(
      () =>
        document.querySelector("#statusLab").textContent ===
        "Saved to your account",
    );
    await p.click("#catalog");
    await p.click('[data-open="' + id + '"]');
    assert.match(await p.innerText(".rawLine"), new RegExp("= " + raw[0]));
    const [csv] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#exportLab"),
    ]);
    const contents = await readFile(await csv.path(), "utf8");
    assert.ok(contents.includes('"' + raw[0] + '","' + raw[1] + '"'));
    assert.ok(contents.includes('"Field"'));
    if (id === "osmosis") {
      await p.check("#pair");
      await p.fill("#x", "1");
      await p.fill("#raw0", "0");
      await p.fill("#raw1", "5");
      await p.click("#recordLab");
      assert.equal(await p.locator("[data-remove]").count(), 2);
    }
    await p.click("#catalog");
  }
  console.log(
    "Raw measurement, validation, persistence and export checks passed",
  );
  await p.click('[data-open="osmosis"]');
  await p.click(".practiceSet summary");
  if (process.env.LAB_SCREENSHOTS)
    await p.screenshot({ path: "test-output/desk.png" });
  await p.setViewportSize({ width: 390, height: 844 });
  if (process.env.LAB_SCREENSHOTS)
    await p.screenshot({ path: "test-output/labmobile.png" });
  assert.deepEqual(errors, []);
  await b.close();
  process.exit(0);
} catch (err) {
  console.error(err, errors);
  await b.close();
  process.exit(1);
}
