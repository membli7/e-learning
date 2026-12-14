import { chromium } from "playwright";
import assert from "node:assert/strict";
process.env.HOST = "127.0.0.1";
process.env.PORT = "34582";
process.env.DB_PATH = ":memory:";
process.env.DEMO = "1";
await import("./server.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const errors = [];
  const p = await b.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://127.0.0.1:34582", { waitUntil: "networkidle" });
  const click = (a) =>
    p
      .locator('[data-act="' + a + '"]')
      .first()
      .click({ timeout: 2500 });
  p.setDefaultTimeout(3500);
  await p.setViewportSize({ width: 390, height: 850 });
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  await p.setViewportSize({ width: 1280, height: 850 });
  await click("learn:0:2");
  await click("match");
  await click("pair:word:1");
  await click("pair:en:1");
  assert.match(await p.locator("#feedback").textContent(), /Correct/);
  await click("quiz");
  for (let i = 0; i < 4; i++) {
    const r = p.locator("input").first();
    if ((await r.getAttribute("type")) === "radio") await r.check();
    else await r.fill("test");
    await p.locator("form button").click();
  }
  await p.waitForSelector(".trial");
  console.log(await p.locator("h1").innerText());
  await click("page:2");
  await p.waitForSelector('#designIndex')
  assert.equal(await p.locator('#designIndex .design').count(),15)
  await p.click('#designIndex > summary')
  await p.locator('#designIndex .design summary').first().click()
  await p.locator('[data-design-id=density]').first().click()
  assert.match(await p.innerText('.refs'),/Grade 7 Integrated Science/)
  await p.click('#catalog')
  await p.selectOption("#grade", "Grade 10");
  await p.selectOption("#field", "Physics");
  await p.fill("#findLab", "Hooke");
  await p.click("[data-open=spring]");
  await p.fill("#hypothesis", "More force stretches a spring");
  await p.fill("#controls", "Same spring");
  for (const [x, y] of [
    [1, 1.8],
    [1, 2.2],
    [2, 4],
  ]) {
    await p.fill("#x", String(x));
    await p.fill("#y", String(y));
    await p.click("#recordLab");
    await p.waitForFunction(() =>
      document.querySelector("#statusLab").textContent.startsWith("Saved"),
    );
  }
  await p.fill('#series','Control')
  await p.fill('#x','1')
  await p.fill('#y','9')
  await p.click('#recordLab')
  await p.waitForFunction(()=>document.querySelector('#statusLab').textContent.startsWith('Saved'))
  assert.match(await p.innerText('#readings'),/Control · 1 trial/)
  await p.fill('#series','')
  await p.selectOption("#mode", "Simulation");
  await p.fill("#x", "2");
  await p.click("#recordLab");
  await p.waitForSelector("#instrument svg");
  await p.waitForFunction(() =>
    document.querySelector("#statusLab").textContent.startsWith("Saved"),
  );
  assert.equal(await p.locator("#readings .graph").count(), 1);
  assert.match(
    await p.locator("#readings").innerText(),
    /Simulation · 1 trial/,
  );
  await p.setViewportSize({ width: 390, height: 840 });
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    p.click("#exportLab"),
  ]);
  assert.equal(file.suggestedFilename(), "spring.csv");
  await p.click("#catalog");
  await p.click("[data-open=spring]");
  assert.equal(await p.inputValue("#controls"), "Same spring");
  assert.equal(await p.locator("[data-remove]").count(), 5);
  await p.click("#catalog");
  await p.selectOption("#field", "Computation");
  await p.selectOption("#grade", "University");
  await p.fill("#findLab", "");
  assert.equal(await p.locator(".labcard").count(), 12);
  await p.click("[data-open=binary]");
  await p.fill("#hypothesis", "Logarithmic cost");
  await p.fill("#x", "64");
  await p.click("#recordLab");
  assert.equal(await p.innerText("#latest"), "Comparisons = 7");
  await p.setViewportSize({ width: 1280, height: 850 });
  await click("page:2");
  await click("course:1");
  await click("learn:1:0");
  await click("record");
  await p.locator("#range").fill("16");
  await click("record");
  assert.match(await p.locator("#conclusion").innerText(), /matches/);
  await click("page:4");
  await click("create");
  await p.locator("input[name=title]").fill("Quiz night");
  await p.locator("form button").click();
  await p.waitForSelector("article");
  await click("account");
  await click("profile:2");
  await click("page:3");
  await click("create");
  await p.locator("input[name=title]").fill("Science call");
  await p.locator("input[name=link]").fill("https://zoom.us/j/123456789");
  const date = new Date(Date.now() + 3600000);
  await p
    .locator("input[name=start]")
    .fill(
      new Date(+date - date.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16),
    );
  await p.locator("form button").click();
  await p.waitForSelector("article");
  await click("account");
  await click("profile:3");
  await click("alerts");
  await p.waitForSelector("dialog article");
  assert.match(await p.locator("dialog").innerText(), /Join Zoom/);
  await click("close");
  await click("page:5");
  await p.locator("select").selectOption("Biology");
  await click("page:2");
  await click("course:5");
  await click("learn:5:0");
  await p.locator("#anatomy").selectOption("1");
  assert.equal(await p.locator(".anatomy h3").textContent(), "Lungs");
  await click("page:1");
  await click("course:0");
  await click("learn:0:7");
  await click("build:0");
  for (const word of ["Comment", "ça", "va", "?"])
    await p
      .locator("#builder")
      .getByText(word, { exact: true })
      .first()
      .click();
  assert.match(await p.locator("#builder").innerText(), /Next sentence/);
  await click("account");
  await click("logout");
  await click("signUp");
  await p.locator("[name=name]").fill("New student");
  await p.locator("[name=password]").fill("password-demo");
  await p.locator("form button").click();
  await p.waitForSelector(".hero");
  assert.match(await p.locator("h1").innerText(), /New/);
  assert.deepEqual(errors, []);
  console.log("Browser smoke checks passed");
  await b.close();
  process.exit(0);
} catch (err) {
  console.error(err);
  await b.close();
  process.exit(1);
}
