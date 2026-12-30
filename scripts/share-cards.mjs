// Render with the same typefaces as the website. Run after a production build.
import { chromium } from "playwright";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const cards = [
  ["/work", "Selected", "work.", "Design, development & film", "home"],
  ["/start", "Let’s build", "something.", "Tell us about your project", "airmail"],
  ["/about", "Inside", "DelighTech.", "Our people & process", "myolaoluwa-studio"],
  ["/privacy", "Your privacy", "at DelighTech.", "Data, enquiries & choices", "skyline"],
  ["/work/cashflow", "Cashflow", "in action.", "Bookkeeping for web & Android", "cash"],
  ["/work/portlix", "Portlix", "for freelancers.", "Clients, projects & follow-ups", "mobile"],
  ["/work/story", "The Story", "House.", "Publishing agency website", "story"],
  ["/work/bookforge", "BookForge", "for authors.", "Publishing agency website", "bookforge"],
  ["/work/oracle", "Oracle", "market radar.", "On-chain research tools", "city"],
  ["/work/edmund-katso", "Edmund", "Spencer Katso", "Author website & catalogue", "websites/edmund-katso-desktop"],
  ["/work/pj-ray", "P.J. Ray", "a memoir.", "An author’s website", "websites/pj-ray-desktop"],
  ["/services/business-websites", "Website", "design.", "From first visit to enquiry", "story"],
  ["/services/mobile-apps", "Mobile app", "development.", "From first screen to launch", "mobile"],
  ["/services/web-applications", "Custom", "web apps.", "Built for the way you work", "cash"],
  ["/services/saas-products", "SaaS product", "development.", "From sign-up to subscription", "home"],
  ["/services/ongoing-improvements", "Better apps", "& websites.", "Redesigns, upgrades & support", "bookforge"],
  ["/services/ugc-video", "Product films", "& UGC video.", "Product demos and launch ads", "vellune-film"],
  ["/services/ai-automation", "AI workflow", "automation.", "Connect the tools you use", "city"],
  ["/solutions/publishing-agency-websites","Publishing","websites.","From manuscript to quote","bookforge"],
  ["/solutions/bookkeeping-app-development","Bookkeeping","apps.","From entry to daily balance","cash"],
  ["/solutions/custom-crm-development","Custom CRM","development.","Clients, projects and follow-ups","mobile"],
  ["/films/cashflow","Cashflow","cashbook.","Bookkeeping demo","cashflow-film"],
  ["/films/nomi","Nomi","payments.","Digital payments film","nomi-film"],
  ["/films/vellune","Vellune","Dew Veil.","A morning skincare ritual","vellune-film"],
  ["/solutions/author-websites", "Websites", "for authors.", "From discovery to the first page", "websites/edmund-katso-desktop"],
  ["/insights", "Studio", "insights.", "Guides for planning a product", "pavilion"],
  ["/insights/how-to-scope-a-web-application", "Planning", "a web app.", "DelighTech insights", "cash"],
  ["/insights/responsive-website-or-mobile-app", "Website or", "mobile app?", "DelighTech insights", "mobile"],
  ["/insights/prepare-for-software-discovery-call", "Your first", "project brief.", "DelighTech insights", "airmail"],
];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: {width:1200,height:630} });
  await page.goto(process.env.BASE_URL || "http://localhost:3000", {waitUntil:"domcontentloaded"});
  await page.evaluate(async () => {
    await document.fonts.load("650 90px 'Space Grotesk'");
    await document.fonts.load("italic 100px 'Instrument Serif'");
    await document.fonts.ready;
    const frame = document.createElement("div");
    frame.id="social";
    document.body.appendChild(frame);
  });
  await page.addStyleTag({content:`
    #social{position:fixed;inset:0;isolation:isolate;z-index:2147483647;background:#06231b;color:#fffef3;font-family:var(--font-display)}
    #social .land{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-3}
    #social:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#042319 2%,#042319ef 26%,#06251acf 43%,#04231908 79%),linear-gradient(0deg,#02180ff0,transparent 40%);z-index:-2}
    #social header{position:absolute;top:58px;left:61px;font-size:47px;letter-spacing:-2.8px;font-weight:700;display:flex;align-items:center;gap:13px}
    #social header img{width:66px}
    #social h1{position:absolute;top:206px;left:70px;font-size:95px;line-height:1.02;letter-spacing:-6.4px;font-weight:640;margin:0;white-space:nowrap}
    #social em{display:block;font:italic 115px/1.05 var(--font-serif);letter-spacing:-3px;color:#d0f766}
    #social footer{position:absolute;bottom:62px;left:73px;display:flex;align-items:center;gap:17px;font-size:32px;font-weight:500;letter-spacing:-1.15px}
    #social footer:before{content:"";width:42px;height:3px;background:#d0f766}
    #social .window{position:absolute;width:765px;right:-233px;top:102px;transform:perspective(1550px) rotateY(-19deg) rotate(5deg);border:7px solid #16271f;border-radius:22px;box-shadow:0 30px 75px #041710bb,0 0 0 2px #fffffc85}
    #social .phone{position:absolute;right:67px;top:108px;width:226px;transform:rotate(9deg);border:7px solid #0e1816;border-radius:34px;box-shadow:0 28px 38px #00190dbb,0 0 0 2px #ffffffbb}
    #social .front{right:253px;top:54px;transform:rotate(-7deg)}
    #social .paired{right:31px;top:176px}
    #social .homephone{right:260px;top:214px;width:212px;transform:rotate(-8deg)}
    #social .product{object-position:center;left:34%;width:84%}
    #social:has(.product):before{background:linear-gradient(90deg,#042319 34%,#042319ed 43%,transparent 74%),linear-gradient(0deg,#02180fc9,transparent 36%)}
    #social .portrait{left:9%;width:102%}
    #social .studio{object-position:80% 42%}
  `});
  mkdirSync("public/share",{recursive:true});
  // Keep the approved homepage artwork when regenerating the page templates.
  const manifest = {
    "/insights/website-enquiry-check": ["insights-website-enquiry-check-cde75586b8", "DelighTech — Is your website losing enquiries? Five checks before a redesign."],
    "/insights/business-growth-checklist": ["insights-business-growth-checklist-8e566ce8d6", "DelighTech — Business Growth Checklist. Ten practical website and workflow checks."],
    "/": [
      "studio-ef5d9d16ce",
      "DelighTech — We design. We build. Light-mode Cashflow desktop and mobile screens in front of the floating studio. Explore our work."
    ],
  };
  for(const [route,first,second,caption,art] of cards) {
    const screen=art==="story"||art==="bookforge"||art.startsWith("websites/");
    const scene = screen || ["mobile","cash","home"].includes(art) ? "above" : art;
    const phone=(name,cls)=>`<img class="phone ${cls}" src="/media/${name}.webp">`;
    const window=(name)=>`<img class="window" src="/media/${name}.webp">`;
    const visual=screen ? window(art) : art==="mobile" ? phone("02-clients","paired")+phone("01-home","front")
      : art==="cash" ? window("cash-current-dashboard")+phone("cash-current-books","homephone")
      : art==="home" ? window("cash-current-night")+phone("01-home","homephone") : "";
    const html=`<img class="land ${scene==="vellune-film"?"product":scene==="myolaoluwa-studio"?"portrait":"studio"}" src="/media/${scene}.webp">
      ${visual}<header><img src="/delightech-mark.svg">DelighTech</header>
      <h1>${first}<em>${second}</em></h1><footer>${caption}</footer>`;
    await page.evaluate(async html=>{
      const el=document.getElementById("social");
      el.innerHTML=html;
      await Promise.all([...el.querySelectorAll("img")].map(img=>img.decode()));
      await document.fonts.ready;
      const title=el.querySelector("h1");
      if(title.offsetWidth>570) title.style.transform="scale("+570/title.offsetWidth+")";
      title.style.transformOrigin="left center";
    },html);
    const jpg=await page.screenshot({type:"jpeg",quality:85});
    const id=(route.slice(1).replaceAll("/","-")||"studio")+"-"+createHash("sha256").update(jpg).digest("hex").slice(0,10);
    writeFileSync("public/share/"+id+".jpg",jpg);
    manifest[route]=[id,"DelighTech — "+first+" "+second+" "+caption];
    console.log(route,id,jpg.length);
  }
  writeFileSync("src/lib/share-cards.ts","// Generated by scripts/share-cards.mjs\nexport const cards: Record<string, [string, string]> = "+JSON.stringify(manifest,null,2)+";\n");
} finally { await browser.close(); }
