import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
const base = "http://127.0.0.1:3197";
const server = spawn(process.execPath, ["tests/preview.mjs", "3197"], {
  stdio: "inherit",
});
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    reducedMotion: "reduce",
    permissions: ["clipboard-write"],
  });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (let n = 0; n < 50; n++) {
    if (await fetch(base).catch(() => false)) break;
    await page.waitForTimeout(150);
  }
  await page.goto(base);
  const loc = (s) => page.locator(s);
  const fit = async () =>
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      page.url() + " overflow " + page.viewportSize().width,
    );
  for (const width of [1440, 1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await fit();
    await page.screenshot({ path: join(tmpdir(), "eva" + width + ".png") });
    console.log(width);
  }
  const cv = page.waitForEvent("download");
  await loc("a[download]").click();
  assert.equal((await cv).suggestedFilename(), "Eva-Jahan-CV.pdf");
  assert.equal(await loc(".preview").count(), 6);
  await loc(".preview").first().click();
  await loc("dialog[open]").waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await loc("dialog[open]").count(), 0);
  for (const img of await loc(".preview img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((el) => el.decode());
  }
  await loc("#games").screenshot({ path: join(tmpdir(), "games.png") });
  await loc("#games [aria-label='Board 1']").click();
  await loc("#games [aria-label='Square 3 empty']").click();
  assert.match(
    await loc("#games [role=status]").innerText(),
    /O to play.*board 3/,
  );
  await page.getByRole("button", { name: "Restart" }).click();
  assert.match(await loc("#games [role=status]").innerText(), /X to play/);
  for (let turn = 0; turn < 81; turn++) {
    const available = loc("#games [aria-label^='Square']:enabled");
    if (!(await available.count())) break;
    await available.first().click();
  }
  assert.match(await loc("#games [role=status]").innerText(), /wins!|Draw/);
  await page.getByRole("button", { name: "Memory pairs" }).click();
  await page.getByRole("button", { name: "Shuffle and play" }).click();
  await loc("[aria-label='Tile 1 hidden']").click();
  await loc("[aria-label='Tile 2 hidden']").click();
  assert.match(await loc("#games [role=status]").innerText(), /1 turn/);
  await fit();
  await page.evaluate(() => window.scrollTo(0, 0));
  await loc(".mobile").click();
  await page.keyboard.press("Escape");
  assert(await loc(".mobile:focus").count());
  await loc(".mobile").click();
  await loc("nav a").nth(2).click();
  await page.waitForURL("**/#projects");
  await loc(".theme").click();
  await page.reload();
  assert.equal(await loc("html").getAttribute("data-theme"), "light");
  for (const [i, count] of [7, 1, 1, 3, 2, 7].entries()) {
    await loc("#projects [aria-pressed]")
      .nth(i % 5)
      .click();
    assert.equal(await loc(".project").count(), count);
    await fit();
  }
  await loc("#skills summary").first().click();
  assert.equal(await loc("#skills details[open]").count(), 1);
  await loc("[role=tab]").first().click();
  await page.keyboard.press("ArrowRight");
  assert.match(await loc("#timeline").innerText(), /AIUB/);
  await loc("form button").click();
  assert.equal(await loc("form :invalid").count(), 4);
  await loc('[aria-label="Copy email"]').click();
  await page.getByText("Email copied").waitFor();
  for (const [key, val] of Object.entries({
    Name: "Test",
    Email: "test@example.org",
    Subject: "Hello",
    Message: "   ",
  }))
    await loc('[name="' + key + '"]').fill(val);
  await loc("form button").click();
  await page.getByText(/fill in all/).waitFor();
  await loc("textarea").fill("Draft");
  await loc("form button").click();
  await page.getByText(/Send from/).waitFor();
  const paths = await loc(".project a").evaluateAll((items) =>
    items.map((a) => a.href),
  );
  assert.equal(new Set(paths).size, 7);
  await loc(".project a").first().click();
  await page.waitForURL(paths[0]);
  await loc(".between a").last().click();
  await page.waitForURL(paths[1]);
  await loc(".study > a").click();
  await page.waitForURL("**/#projects");
  for (const url of paths) {
    assert.equal((await page.goto(url)).status(), 200);
    await fit();
    assert.equal(await loc(".between a").count(), 2);
  }
  for (const route of [
    "/sitemap.xml",
    "/robots.txt",
    "/social.png",
    "/icon.svg",
  ])
    assert.equal((await page.request.get(base + route)).status(), 200, route);
  assert.deepEqual(errors, []);
  console.log("Passed", tmpdir());
} finally {
  await browser?.close();
  server.kill();
}
