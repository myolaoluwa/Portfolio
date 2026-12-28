/* eslint-disable @typescript-eslint/no-require-imports */
require("./agency-browser.cjs")(
  "opening and flight",
  async ({ page, base, assert }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    const skip = page.getByRole("button", { name: "Skip intro" });
    const intro = page.locator("[data-studio-intro]");
    await intro.waitFor();
    assert.equal(await skip.count(), 0);
    await intro.waitFor({state:"hidden"});
    assert.equal(await page.getByRole("button", { name: /Replay cinematic intro|Next scene|Previous scene/ }).count(), 0);
    assert.ok(await skip.isHidden());
    await page.reload({waitUntil: "domcontentloaded"});
    assert.ok(await skip.isHidden());
    const bird = page.locator('button[data-pip]');
    // Capture in the browser so slow test runners don't miss the first frame.
    const [distant, approaching] = await page.evaluate(() => new Promise(resolve => {
      let first;
      const sample = () => {
        const pip = document.querySelector(".hero [data-pip]");
        if (pip && !pip.parentElement.hidden) {
          const {x, y, width} = pip.getBoundingClientRect();
          first ??= {x, y, width, front: pip.querySelector('[data-part="front"]').style.opacity};
          if (width > first.width * 3 || !pip.parentElement.hasAttribute("data-airborne")) {
            resolve([first, {x, width}]);
            return;
          }
        }
        requestAnimationFrame(sample);
      };
      sample();
      setTimeout(() => resolve([]), 10000);
    }));
    const hero = await page.locator(".hero").boundingBox();
    assert.ok(Math.abs(distant.x/hero.width-.88)<.03 && distant.y < hero.height*.28 && distant.width < 28, "Start at the rooftop tree");
    assert.equal(distant.front, "1");
    const feathers = bird.locator('[data-part="span"] path').nth(1);
    assert.equal(await bird.locator('[data-part="front"]').evaluate(el => el.style.opacity), "1");
    const initialWing = await feathers.getAttribute("d");
    await page.waitForFunction(initial =>
      document.querySelector('[data-part="span"] path:nth-child(2)')?.getAttribute("d") !== initial,
    initialWing);
    const rest = async () => page.waitForTimeout(3230);
    const scroll = async (y) =>
      page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
    assert.ok(approaching.width > distant.width * 2 && approaching.x < distant.x);
    await page.waitForFunction(() => !document.querySelector('.hero [data-pip]').parentElement.hasAttribute('data-airborne'));
    const home = await bird.boundingBox();
    const checkFront = async () => {
      const pose = await bird.evaluate(el => {
        const part = name => el.querySelector(`[data-part="${name}"]`);
        const center = node => {
          const box = node.getBoundingClientRect();
          return box.x + box.width/2;
        };
        return {
          front: getComputedStyle(part("front")).opacity,
          side: getComputedStyle(part("profile")).opacity,
          offset: center(part("note")) - center(part("front")),
          upright: part("note").querySelector("text").getScreenCTM().a > 0,
        };
      });
      assert.equal(pose.front, "1");
      assert.equal(pose.side, "0");
      assert.ok(pose.upright && Math.abs(pose.offset) < 3);
    };
    await checkFront();
    assert.ok(home.width > approaching.width);
    const workTop = async () => page.locator("#work").evaluate(el =>
      Math.ceil(scrollY + el.getBoundingClientRect().top));
    const edge = await workTop();
    await scroll(edge - 24);
    await page.waitForTimeout(300);
    assert.equal(await bird.evaluate(el => el.parentElement.hasAttribute("data-airborne")), false,
      "Pip stays put until Selected Work reaches the top");
    await scroll(edge);
    await page.waitForFunction(() => {
      const pip = document.querySelector("[data-work-departure][data-airborne] [data-pip]");
      if (!pip) return false;
      const box = pip.getBoundingClientRect();
      return Number(pip.style.opacity) > .9 && box.top >= 0 &&
        box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth;
    });
    await scroll(1100);
    await bird.waitFor({ state: "hidden" });
    await page.locator("#pip-work").evaluate(el => el.scrollIntoView({block:"center",behavior:"instant"}));
    await rest();
    assert.equal(await page.locator('#pip-work [data-pip]').count(), 1);
    await scroll(1250);
    await bird.waitFor({ state: "hidden" });
    assert.ok(await bird.isHidden(), "No fixed bird covering project images");
    await scroll(0);
    await rest();
    assert.equal(await bird.evaluate(el => el.parentElement.dataset.route), "1", "Return from the sun");
    await checkFront();
    assert.ok(Math.abs((await bird.boundingBox()).x - home.x) < 2);
    await scroll(await workTop());
    await page.waitForTimeout(540);
    await scroll(0);
    await rest();
    assert.ok(Math.abs((await bird.boundingBox()).x - home.x) < 2, "Recover after a mid-flight reversal");
    assert.equal(await bird.evaluate(el => el.parentElement.hasAttribute("data-airborne")), false);
    await bird.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");

    const perch = page.locator("#pip-perch");
    const checkFeet = async () => {
      await checkFront();
      const branch = await perch.boundingBox();
      const pip = await bird.boundingBox();
      assert.ok(Math.abs(pip.x + (pip.width * 140) / 248 - branch.x) < 2);
      assert.ok(Math.abs(pip.y + (pip.height * 146) / 190 - branch.y) < 2);
    };
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const y = await perch.evaluate(
        (el) => scrollY + el.getBoundingClientRect().top - 422,
      );
      await scroll(y);
      await page.waitForTimeout(700);
      assert.ok(
        (await bird.boundingBox()).width < (width === 390 ? 112 : 153),
        "Pip approaches from the clouds",
      );
      await rest();
      await checkFeet();
      await scroll(y + 60);
      await page.waitForTimeout(110);
      await checkFeet();
      await scroll(y + 500);
      await rest();
      assert.ok(await bird.isHidden(), "Pip leaves the tree and disappears");
      await scroll(y);
      await rest();
      await checkFeet();
      await bird.click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
      await scroll(0);
      await rest();
    }
    await page.locator("#contact").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
    await rest();
    await page.locator('#pip-contact [data-pip]').click();
    await page.getByRole("link", {name:"Send your idea"}).waitFor();
    await page.keyboard.press("Escape");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await perch.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(80);
    assert.equal(
      await bird.evaluate(
        (el) =>
          el
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === "running").length,
      ),
      0,
    );
  },
).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
