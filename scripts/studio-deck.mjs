import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const image = (name) =>
  "data:image/webp;base64," +
  readFileSync("public/media/" + name + ".webp").toString("base64");
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
try {
  const page = await browser.newPage();
  const slides = [
    [
      "Independent design & engineering",
      "Digital products<br><i>that take flight.</i>",
      "DelighTech builds websites, mobile apps, SaaS products and AI workflows for teams worldwide.",
      "above",
      "",
    ],
    [
      "Our practice",
      "What we build",
      "<b>Websites</b> / From an author’s first book to a booking platform.<br><br><b>Software</b> / Web and mobile apps, SaaS, customer portals and dashboards.<br><br><b>Growth</b> / AI automation, ongoing improvements and AI-generated or creator-led videos.",
      "",
      "Explore services",
    ],
    [
      "Our product · Web and Google Play",
      "Cashflow",
      "A shop owner needs to know what’s left after a busy day. A shared cashbook connects sales and expenses to the balance, with access controls for each book.",
      "cash-current-dashboard",
      "Explore Cashflow",
    ],
    [
      "Our product · Android in closed testing",
      "Portlix",
      "When a past client returns, a freelancer can find their last project, check a promise and act on a reminder in one workspace.",
      "04-follow-ups",
      "Explore Portlix",
    ],
    [
      "Client work · Publishing agency website",
      "The Story House",
      "Authors can start with the stage of their manuscript, find the right service and request a quote with the details a publisher needs.",
      "story",
      "Explore The Story House",
    ],
    [
      "Working together",
      "Your first step",
      "Tell us who your customer is and where they get stuck. We’ll agree on scope, milestones and cost before starting. Review working versions as we build, then plan handover and support.<br><br>Olaoluwa Moshood / Studio lead",
      "skyline",
      "hello@delightech.net",
    ],
  ];
  const links = [
    "",
    "#services",
    "work/cashflow",
    "work/portlix",
    "work/story",
    "",
  ];
  await page.setContent(
    `<!doctype html><html lang="en"><title>DelighTech · Studio capabilities</title><style>
@page{size:1280px 720px;margin:0}*{box-sizing:border-box}body{margin:0;font:25px/1.45 Arial;color:white}section{width:1280px;height:720px;break-after:page;background:#13271f center/cover;position:relative;padding:56px 76px}section:last-of-type{break-after:auto}header{font-weight:bold;letter-spacing:-1px;font-size:29px;margin-bottom:93px}span{float:right}small,span{color:#d0f766;font:17px monospace;letter-spacing:2px;text-transform:uppercase}h1{font:600 67px/.99 Arial;letter-spacing:-4px;margin:23px 0}i{font:italic 78px/1 Georgia;color:#d0f766}p{max-width:520px}a{color:#d0f766;position:absolute;bottom:66px}img{position:absolute;right:62px;top:120px;width:565px;height:505px;object-fit:contain}section:nth-of-type(2) p{max-width:960px}section:nth-of-type(5) h1{font-size:59px}</style>` +
      slides
        .map(([label, title, desc, file, cta], i) => {
          const cover = i === 0 || i === 5;
          return `<section style="${cover ? "background-image:linear-gradient(90deg,#082519ed,transparent),url(" + image(file) + ")" : ""}"><header>DelighTech<span>0${i + 1} / 06</span></header><small>${label}</small><h1>${title}</h1><p>${desc}</p>${cover || !file ? "" : '<img alt="' + title + '" src="' + image(file) + '">'}<a href="${i === 5 ? "mailto:hello@delightech.net" : "https://delightech.net/" + links[i]}">${cta || "delightech.net"} ↗</a></section>`;
        })
        .join(""),
  );
  await page.pdf({
    path: "public/DelighTech.pdf",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
  });
} finally {
  await browser.close();
}
