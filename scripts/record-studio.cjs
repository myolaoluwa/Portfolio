/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const root = process.env.BASE_URL || "http://127.0.0.1:3446";
const out = fs.mkdtempSync(path.join(os.tmpdir(), "dt-film-"));
console.log(out);
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: [
      "--mute-audio",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
    ],
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 810 },
  });
  const cd = await page.context().newCDPSession(page);
  const times = [];
  let first;
  cd.on("Page.screencastFrame", (e) => {
    cd.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(
      () => {},
    );
    const t = e.metadata.timestamp;
    if (!first) first = t;
    const name = String(times.length).padStart(5, "0") + ".jpg";
    fs.writeFileSync(path.join(out, name), Buffer.from(e.data, "base64"));
    times.push(t - first);
  });
  let px = 1190,
    py = 590;
  const wait = (ms) => page.waitForTimeout(ms);
  const scroll = async (to, ms = 900) =>
    page.evaluate(
      ([to, ms]) =>
        new Promise((done) => {
          const y = scrollY,
            start = performance.now();
          const end = Math.min(
            document.documentElement.scrollHeight - innerHeight,
            Math.max(0, to),
          );
          const step = (now) => {
            const t = Math.min(1, Math.max(0, (now - start) / ms)),
              f = t * t * (3 - 2 * t);
            scrollTo({ top: y + (end - y) * f, behavior: "instant" });
            if (t === 1) done();
            else requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      [to, ms],
    );
  const show = async (selector, offset = 0, ms = 950) => {
    const target = await page
      .locator(selector)
      .first()
      .evaluate((e, offset) => {
        const r = e.getBoundingClientRect();
        return scrollY + r.y + r.height / 2 - 405 + offset;
      }, offset);
    await scroll(target, ms);
  };
  const move = async (x, y, dur = 570) => {
    const start = performance.now(),
      x0 = px,
      y0 = py,
      curve =
        Math.min(64, Math.hypot(x - x0, y - y0) * 0.17) * (y > y0 ? 1 : -1);
    for (;;) {
      const t = Math.min(1, (performance.now() - start) / dur),
        f = t * t * (3 - 2 * t);
      px = x0 + (x - x0) * f + curve * Math.sin(Math.PI * f);
      py = y0 + (y - y0) * f - curve * 0.68 * Math.sin(Math.PI * f);
      await page.mouse.move(px, py);
      if (t >= 1) break;
      await wait(10);
    }
  };
  const point = async (sel, ms = 560, rx = 0.52, ry = 0.5) => {
    const el = typeof sel === "string" ? page.locator(sel).first() : sel;
    const r = await el.boundingBox({ timeout: 2600 });
    if (!r || r.y + r.height * ry > 806 || r.y + r.height * ry < 0)
      throw Error("target outside shot " + sel + JSON.stringify(r));
    await move(r.x + r.width * rx, r.y + r.height * ry, ms);
  };
  const tap = async (...args) => {
    await point(...args);
    await wait(136);
    await page.mouse.down();
    await wait(94);
    await page.mouse.up();
  };
  const log = async (name) =>
    console.log(
      name,
      Math.round(times.at(-1) * 10) / 10,
      times.length,
      await page.evaluate(() => Math.round(scrollY)),
    );
  try {
    page.setDefaultTimeout(4500);
    await page.goto(root + "/work/cashflow");
    await wait(700);
    await page.goto(root + "/start");
    await wait(460);
    await page.goto(root + "/");
    await wait(2400);
    await page.evaluate(async () => {
      sessionStorage.removeItem("studio-intro");
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode().catch(() => {});
        }),
      );
    });
    await page.addInitScript(() => {
      const pointer = document.createElement("div");
      pointer.innerHTML =
        '<svg viewBox="0 0 24 30" width="22" height="28"><path d="M2 2L2 24L8 18L12 27L16 25L12 16L21 16Z" fill="white" stroke="#15221e" stroke-width="1.3" stroke-linejoin="round"/></svg>';
      pointer.style.cssText =
        "position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647;filter:drop-shadow(0px 2px 2px #0005);transform:translate(1188px,588px)";
      const parent = () =>
        document.querySelector("dialog[open]") || document.body;
      const update = (x, y) => {
        const host = parent();
        if (!host) return;
        if (pointer.parentNode !== host) host.appendChild(pointer);
        pointer.style.transform =
          "translate3d(" + (x - 2) + "px," + (y - 2) + "px,0)";
      };
      window.addEventListener(
        "mousemove",
        (e) => update(e.clientX, e.clientY),
        true,
      );
      window.addEventListener(
        "mousedown",
        () => (pointer.style.scale = ".82"),
        true,
      );
      window.addEventListener(
        "mouseup",
        () => (pointer.style.scale = "1"),
        true,
      );
      window.addEventListener(
        "play",
        (e) => {
          if (e.target.tagName === "VIDEO") e.target.muted = true;
        },
        true,
      );
    });
    await page.mouse.move(px, py);
    await cd.send("Page.startScreencast", {
      format: "jpeg",
      quality: 94,
      maxWidth: 1440,
      maxHeight: 810,
      everyNthFrame: 1,
    });
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.mouse.move(px, py);
    await wait(2350);
    await move(1110, 388, 680);
    await wait(1450);
    await move(910, 559, 650);
    await wait(220);
    await tap(".pitch .outline", 730);
    await wait(1150);
    await log("selected");
    await scroll(900, 400);
    await wait(450);
    await tap('.tile[href="/work/cashflow"] .caseLink', 820);
    await page.waitForURL("**/work/cashflow");
    await wait(950);
    await scroll(487, 880);
    await wait(800);
    await tap(".captures button:nth-child(2)", 660);
    await wait(1150);
    await tap(".captures button:nth-child(3)", 360);
    await wait(1300);
    await move(910, 490, 620);
    await page.goto(root + "/#work");
    await page.mouse.move(px, py);
    await wait(750);
    await log("back");
    await show('.tile[href="/work/portlix"]');
    await wait(230);
    await move(1096, 360, 480);
    await wait(850);
    await show('.tile[href="/work/story"]', 0, 940);
    await move(539, 455, 560);
    await wait(1100);
    await show("#ugc", 0, 1000);
    await wait(530);
    await tap("#ugc button:nth-child(3)", 530);
    await move(507, 621, 440);
    await wait(2770);
    await page.locator("#ugc video").evaluate((v) => v.pause());
    await log("ugc");
    await show(".indexLink:nth-last-child(3)", 0, 870);
    await point(".indexLink:nth-last-child(4)", 470, 0.23);
    await wait(700);
    await point(".indexLink:nth-last-child(2)", 440, 0.24);
    await wait(580);
    await point(".indexLink:last-child", 320, 0.18);
    await wait(550);
    await move(1277, 590, 540);
    await show(".grove", 0, 1020);
    await wait(2720);
    await log("tree");
    await tap('button[aria-label^="Click me"]', 560);
    await wait(940);
    await tap(page.getByRole("button", { name: "Websites", exact: true }), 540);
    await wait(1340);
    await tap('button[aria-label="Close project guide"]', 620);
    await wait(390);
    await show("#services", -45, 950);
    await point(".offer:nth-child(2)", 420, 0.55);
    await wait(400);
    await show("#services", 46, 500);
    await point(".offer:nth-child(5)", 570, 0.5);
    await wait(710);
    await show("#films", 0, 1070);
    await wait(590);
    await tap("#films article:nth-child(2) button", 640, 0.1, 0.83);
    await move(1325, 640, 470);
    await wait(2560);
    await page.locator("#films video").evaluate((v) => v.pause());
    await log("films");
    await show("#labs", 0, 980);
    await wait(820);
    await tap(".sim button", 690);
    await wait(620);
    await tap(".sim button", 330);
    await wait(730);
    await tap("#labs .filters button:nth-child(2)", 720);
    await wait(980);
    await show(".process", 0, 940);
    await move(600, 492, 480);
    await wait(1120);
    await show(".studio", 0, 800);
    await wait(1350);
    await show("#engagement", 10, 950);
    await wait(420);
    await tap("details summary", 610, 0.21);
    await wait(1220);
    await scroll(20000, 910);
    await wait(800);
    await log("contact");
    await tap(".foot .pill", 650);
    await page.waitForURL("**/start");
    await wait(1200);
    await scroll(180, 640);
    await move(942, 390, 680);
    await wait(1100);
    await page.goto(root + "/#contact");
    await page.mouse.move(px, py);
    await wait(660);
    await scroll(20000, 470);
    await move(965, 650, 700);
    await wait(1720);
    await log("end");
  } catch (err) {
    console.error(err.message, page.url());
    await page.screenshot({ path: path.join(out, "error.jpg") });
    process.exitCode = 1;
  } finally {
    await cd.send("Page.stopScreencast");
    fs.writeFileSync(path.join(out, "times.json"), JSON.stringify(times));
    await browser.close();
  }
})();
