/* eslint-disable @typescript-eslint/no-require-imports */
// Run against the production build. Only the frame and pointer are staged.
const { chromium } = require("playwright");
const { execFileSync } = require("node:child_process");
const { mkdtempSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

const routes = {
  happylife: ["Add Drumsticks", "Add Family pack", "Review basket"],
  checkam: ["360 members", "300 members", "Compare with source", "Read finding"],
  "bible-rush": ["Start challenge", "Noah", "Next question", "Bethlehem", "Next question", "David", "See score"],
  evayoung: ["Studio", "Editorial", "Fri", "Build session brief"],
  scoutly: ["Photography", "Draft proposal", "In 3 days", "Queue follow-up"],
  findr: ["Haircut", "Ada Cuts", "Compare again", "Ike Studio"],
  onyx: ["Editorial", "Illustrated", "Select this direction"],
  seekers: ["Call a neighbour", "Pack food parcels", "Tutor a student"],
};
const dir = mkdtempSync(join(tmpdir(), "spotlight-"));
const size = { width: 1080, height: 600 };
async function capture(browser, id) {
  const context = await browser.newContext({ viewport:size, reducedMotion:"reduce", recordVideo:{dir,size} });
  const page = await context.newPage();
  const start = Date.now();
  await page.goto((process.env.BASE_URL || "http://localhost:3000") + "/work");
  await page.locator('#spotlight article').nth(Object.keys(routes).indexOf(id)).locator('button').first().click();
  const stage = page.locator('[data-stage="' + id + '"]');
  await stage.waitFor();
  await page.addStyleTag({content:`
    dialog[open] {margin:0!important;width:100vw!important;max-height:none!important;border-radius:0!important;}
    dialog>div {padding:0!important;}
    dialog>div>:not([data-stage]) {display:none!important;}
    [data-stage] {height:100vh!important;border-radius:0!important;}
    [data-stage]>div:last-child {font-size:20px;gap:22px;padding:52px;}
    [data-stage]>div:last-child :is(button,p,b) {font-size:21px;}
    [data-stage]>div:last-child small {font-size:17px;}
    [data-stage]>div:last-child>strong {font-size:41px;}
    [data-stage]>div:last-child>div:first-child {font-size:16px;}
    #finger {display:block!important;pointer-events:none;position:fixed;z-index:99;
      width:28px;height:28px;border:2px solid white;background:#ffffff40;
      border-radius:50%;box-shadow:0 1px 9px #081109a0;left:1010px;top:548px;
      transition:top .56s ease,left .56s ease;}
  `});
  await page.evaluate(async () => {
    await document.fonts.ready;
    const dot=document.createElement('div');
    dot.id='finger';
    document.querySelector('dialog[open]').append(dot);
    await document.querySelector('[data-stage] img').decode();
  });
  const offset = (Date.now()-start)/1000 + 0.5;
  await page.waitForTimeout(1900);
  for(const name of routes[id]) {
    const target = stage.getByRole("button", { name:new RegExp("^"+name) }).first();
    await target.waitFor();
    const rect = await target.boundingBox();
    if(rect.y+rect.height > size.height) throw Error("Off-screen control " + name);
    await page.evaluate(({x,y,width,height})=>{
      Object.assign(document.getElementById('finger').style,{left:x+width*.75-14+'px',top:y+height*.5-14+'px'});
    },rect);
    await page.waitForTimeout(640);
    await page.evaluate(()=>document.getElementById('finger').animate(
      [{transform:'scale(1)'},{transform:'scale(.6)',background:'#fff'},{transform:'scale(1.9)',opacity:0}],350));
    await target.click();
    await page.mouse.move(0,0);
    await page.locator('[data-stage] img').evaluate(img=>img.decode());
    await page.waitForTimeout(150);
    await page.evaluate(() => {
      const dot = document.getElementById('finger');
      dot.style.left = '1030px';
      dot.style.top = '550px';
    });
    await page.waitForTimeout(1450);
  }
  await page.waitForTimeout(1450);
  const video = page.video();
  await context.close();
  return [id,offset,await video.path()];
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  const outputs=[];
  try {
    const ids=process.argv.length>2 ? process.argv.slice(2) : Object.keys(routes);
    for(let i=0;i<ids.length;i+=2) {
      outputs.push(...await Promise.all(ids.slice(i,i+2).map(id=>capture(browser,id))));
      console.log("Recorded",ids.slice(i,i+2).join(", "));
    }
  } finally { await browser.close(); }
  for(const [id,offset,path] of outputs) {
    execFileSync(process.env.FFMPEG || 'ffmpeg',['-v','error','-y','-ss',String(offset),'-i',path,
      '-an','-pix_fmt','yuv420p','-c:v','libx264','-crf','18','-preset','fast','-movflags','+faststart',
      'public/spotlights/'+id+'.mp4']);
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
