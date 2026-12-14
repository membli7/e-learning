import { chromium } from "playwright";
import { experiments } from "./public/experiments.js";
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
  assert.equal(await p.innerText("h1"),"Hypothesis Lab");
  await p.waitForSelector(".labcard");
  if (process.env.LAB_SCREENSHOTS)
    await p.screenshot({ path: "test-output/catalog.png" });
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
