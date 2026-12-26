/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dt-reel-"));
const ffmpeg = process.env.FFMPEG || "ffmpeg";
const run = args => execFileSync(ffmpeg, ["-v","error","-y",...args]);
const clips = [];
function cut(input, duration, start = 0, slide = false, end = false) {
  const outfile = clips.length + ".mp4";
  const filter = slide
    ? "scale=3840:2160,zoompan=z='1+on*0.0008':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=" + Math.round(duration*30) + ":s=1280x720:fps=30"
    : "fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720";
  run(["-ss", String(start), "-i", input, "-t", String(duration), "-vf",
    filter+",setsar=1,format=yuv420p"+(end?",fade=out:st=3.3:d=0.7":""),"-an","-c:v","libx264","-threads","3","-crf","20","-preset","veryfast","-colorspace","bt709","-color_trc","bt709","-color_primaries","bt709",path.join(dir,outfile)]);
  clips.push("file '"+outfile+"'");
}
async function render() {
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport:{width:1600,height:900},reducedMotion:"reduce"});
    await page.goto(process.env.BASE_URL || "http://localhost:3000", {waitUntil:"networkidle"});
    await page.evaluate(async () => {
      await document.fonts.ready;
      const screen=document.createElement("div");
      screen.id="film";
      document.body.append(screen);
    });
    await page.addStyleTag({content:`
      #film{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:space-between;overflow:hidden;padding:0 85px;color:#fff}
      #film h2{font-size:98px;font-weight:550;line-height:1.05;letter-spacing:-.07em}
      #film small{display:block;font:24px var(--mono);margin-bottom:28px}
      #film em{display:block;font-size:112px}
      #film .phones{display:flex;gap:28px;transform:rotate(8deg)}
      #film img{box-shadow:0 24px 64px #0004;border-radius:18px}
      #film .phones img{width:340px;border-radius:50px;border:8px solid #13271f}
      #film .phones img+img{transform:translateY(95px)}
      #film .web{width:790px;max-height:660px;object-fit:cover;object-position:top;transform:perspective(1600px) rotateY(-8deg)}
      #film .inbox{font-size:42px;line-height:1.25;max-width:690px;padding:68px;border-radius:30px;color:#10271f;background:#f7f8f1}
      #film .inbox small{color:#325540}
    `});
    const cards = [];
    async function card(bg, label, title, visual="") {
      await page.evaluate(async ({bg,label,title,visual})=>{
        const el=document.getElementById("film");
        el.style.background=bg;
        el.innerHTML="<div><small>"+label+"</small><h2>"+title+"</h2></div>"+visual;
        await Promise.all(Array.from(el.querySelectorAll("img")).map(img=>img.decode()));
        await document.fonts.ready;
      },{bg,label,title,visual});
      await page.waitForTimeout(150);
      const file = path.join(dir,cards.length+".png");
      await page.screenshot({path:file});
      cards.push(file);
    }
    const phones=(x,y)=>'<div class="phones"><img src="/media/'+x+'.webp"><img src="/media/'+y+'.webp"></div>';
    await card("#192f40","Portlix / Mobile","Meet a client.",phones("01-home","02-clients"));
    await card("#183a36","Portlix / Mobile","Keep your<br>next promise.",phones("03-projects","04-follow-ups"));
    await card("#552e25","The Story House / Web","From draft",'<img class="web" src="/media/story.webp">');
    await card("#253f38","BookForge / Web","to publication.",'<img class="web" src="/media/bookforge.webp">');
    for(const [tag,copy] of [["01 / Incoming enquiry","Can you cater our wedding next June? We expect 80 guests."],["02 / Team review","Routed to catering. A reply is ready for approval."]]){
      await card("#0c291f","DelighTech Labs / AI automation","Every lead.<em>In good hands.</em>",'<div class="inbox"><small>'+tag+'</small>'+copy+'</div>');
    }
    await card("linear-gradient(90deg,#061c16dc,transparent),url(/media/above.webp) center/cover","delightech.net","Let’s build<em>something.</em>");
    cut("docs/DelighTech-tour.mp4",2);
    cut("public/media/cashflow-product.mp4",4,6);
    cut("public/media/cashflow-product.mp4",3,26);
    for(const file of cards.slice(0,4)) cut(file,2,0,true);
    cut("public/media/vellune-product.mp4",3,8.6);
    cut("public/media/vellune-product.mp4",2,17);
    cut("public/media/vellune-product.mp4",2,26);
    cut("public/media/nomi-product.mp4",3,21);
    cut(cards[4],2.5,0,true);
    cut(cards[5],2.5,0,true);
    cut(cards[6],4,0,true,true);
    fs.writeFileSync(path.join(dir,"list.txt"),clips.join("\n"));
    run(["-f","concat","-safe","0","-i",path.join(dir,"list.txt"),"-c","copy","-movflags","+faststart",path.join(dir,"final.mp4")]);
    fs.copyFileSync(path.join(dir,"final.mp4"),"public/media/studio-reel.mp4");
  } finally {await browser.close();}
}
render().catch(error=>{ console.error(error);process.exitCode=1; });
