"use client";
import Image from "next/image";
import { catalogue } from "@/lib/catalogue";
import { spotlights } from "@/lib/spotlights";
import { Overture } from "./overture";
import { Courier } from "./courier";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ArrowDown,
  Activity,
  Wallet,
  RotateCcw,
  Play,
  Pause,
} from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { projects, categories, type Project } from "@/lib/projects";

export function Header() {
  const pathname = usePathname();
  const [open, set] = useState(false);
  useEffect(() => {
    if (open)
      document
        .querySelector<HTMLAnchorElement>("#menu a")
        ?.focus({ preventScroll: true });
  }, [open]);
  return (
    <header
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) set(false);
      }}
      className={"mast " + (pathname === "/" ? "over" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar" onClick={() => set(false)}>
        <Link href="/" className="logo">
          <Image src="/delightech-mark.svg" width={34} height={34} alt="" />
          DelighTech
        </Link>
        <nav id="menu" className={open ? "opened" : ""} aria-label="Main">
          {[
            ["/work", "Work"],
            ["/#services", "Services"],
            ["/#labs", "Labs"],
            ["/#process", "Process"],
            ["/about", "Studio"],
            ["/insights", "Insights"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/start" className="pill">
          Start a project <ArrowUpRight />
        </Link>
        <button
          id="toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="menu"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            set(!open);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
const screens = ["01-home", "02-clients", "03-projects", "04-follow-ups"];
function Phone({
  index = 0,
  priority = false,
}: {
  index?: number;
  priority?: boolean;
}) {
  return (
    <div className="phone">
      <Image
        src={"/media/" + screens[index] + ".webp"}
        alt={"Portlix " + projects[0].steps[index][0]}
        width={680}
        height={1470}
        loading={priority ? "eager" : "lazy"}
        unoptimized
      />
    </div>
  );
}
export function Visual({ p, hero = false, alternate = false }: { p: Project; hero?: boolean; alternate?: boolean }) {
  if (p.slug === "cashflow")
    return (
      <div className="cash-stack">
        <Image
          src={alternate ? "/media/cash-current-night.webp" : "/media/cash-current-dashboard.webp"}
          width={1440}
          height={935}
          alt="Cashflow dashboard with three cashbooks and their combined balance"
          unoptimized
        />
        <Image
          src={alternate ? "/media/cash-current-entry.webp" : "/media/cash-current-books.webp"}
          width={790}
          height={1712}
          alt={alternate ? "Android transaction entry" : "Android cashbook list"}
          sizes="150px"
        />
      </div>
    );
  if (p.slug === "story" && alternate)
    return <Image className="storyPhone" width={390} height={844} src="/media/story-mobile.webp" alt="Mobile publishing website" unoptimized />;
  if (p.category === "Author websites")
    return <div className="authorBook">
      <Image src={"/media/" + p.image?.replace("-desktop", "-mobile") + ".webp"}
        width={390} height={844} alt={p.name + " mobile website"} unoptimized />
    </div>;
  if (p.image)
    return (
      <div className="browser">
        <Image
          src={"/media/" + p.image + ".webp"}
          alt={p.name + " website"}
          width={1440}
          height={920}
          sizes="(max-width:750px) 95vw, 56vw"
        />
      </div>
    );
  if (p.slug === "portlix")
    return (
      <div className="pair">
        <Phone index={alternate ? 3 : 1} />
        <Phone index={alternate ? 2 : 0} priority={hero} />
      </div>
    );
  return <ConsoleDemo cash={false} step={2} />;
}
function StudioReel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="watchReel" aria-haspopup="dialog" onClick={() => {
        document.querySelectorAll<HTMLVideoElement>("video").forEach(v => v.pause());
        setOpen(true);
        dialog.current?.showModal();
      }}>
        <Play fill="currentColor" size={16} /> Watch reel <small>0:36</small>
      </button>
      <dialog className="studioReel" ref={dialog} aria-label="DelighTech showreel"
        onClose={() => setOpen(false)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div>
          <div className="row">
            <strong>Studio reel</strong>
            <button aria-label="Close showreel" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          {open && <video controls playsInline autoPlay muted src="/media/studio-reel.mp4"
            aria-label="Silent studio montage of Cashflow, Portlix, The Story House, BookForge, Vellune Dew Veil, Nomi and an automation concept" />}
          <div className="row">
            <a href="#work" onClick={() => dialog.current?.close()}>Explore the projects ↓</a>
            <Link href="/start" onClick={() => dialog.current?.close()}>Start a project ↗</Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
export function Hero() {
  const [i, set] = useState(0);
  const views = [
    ["above", "The floating studio"],
    ["skyline", "Cloud nine"],
    ["summit", "First light"],
  ];
  return (
    <section
      className="hero"
      data-view={views[i][0]}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        e.currentTarget.style.setProperty(
          "--pan",
          (e.clientX / innerWidth - 0.5) * -16 + "px",
        );
        e.currentTarget.style.setProperty(
          "--tilt",
          (e.clientY / innerHeight - 0.5) * -10 + "px",
        );
      }}
    >
      <Image
        key={i}
        src={"/media/" + views[i][0] + ".webp"}
        alt=""
        fill
        preload
        unoptimized
        className="backdrop"
      />
      <Courier />
      <div className="wrap cinema">
        <div className="pitch">
          <div className="status">
            <span /> Available for new projects
          </div>
          <h1>
            We design what’s next.
            <br />
            <em>We build what works.</em>
          </h1>
          <p>
            We build websites, apps and SaaS products, automate everyday work
            with AI and create videos that show your product in action.
          </p>
          <div className="actions">
            <Link href="/start" className="pill">
              Let’s build something <ArrowUpRight />
            </Link>
            <a href="#work" className="outline">
              View work <ArrowDown />
            </a>
          </div>
        </div>
        <div className="reel">
          <StudioReel />
          <div className="controls">
            <span aria-live="polite">
              <b>0{i + 1}</b> &nbsp; / &nbsp; {views[i][1]}
            </span>
            <Overture />
            <button
              aria-label="Previous scene"
              onClick={() => set((i + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button aria-label="Next scene" onClick={() => set((i + 1) % 3)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Slow connections can trigger native lazy loading several screens early.
export function Pine() {
  const pine = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    observer.observe(pine.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="pine" ref={pine}>
      {nearby && <Image src="/media/perch.webp" alt="" fill unoptimized loading="eager" />}
      <div id="pip-perch" />
    </div>
  );
}

export function Gallery({ full = false }: { full?: boolean }) {
  const [filter, set] = useState("All");
  const [alternate, flip] = useState<Record<string, boolean>>({});
  const views: Record<string, string[]> = {
    cashflow: ["Dark mode", "Light mode"],
    portlix: ["Projects & follow-ups", "Home & clients"],
    story: ["Mobile view", "Desktop view"],
  };
  const summaries: Record<string, string> = {
    cashflow: "Trace each change in your balance to a sale or expense.",
    portlix: "See past projects and follow-ups in one client record.",
    story:
      "Find the right publishing service for your draft and request a quote.",
  };
  const items = full
    ? projects.filter((p) => filter === "All" || p.category === filter)
    : [projects[2], projects[0], projects[1]];
  return (
    <>
      {full && (
        <div className="filters">
          {categories.map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => set(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className={"gallery " + (full ? "full" : "")} data-shelf={filter === "Author websites"}>
        {items.map((p, i) => (
          <article className="tile" key={p.slug}>
            <div className={"art " + p.slug} data-alt={!!alternate[p.slug]}>
              <Link href={"/work/" + p.slug} className="artLink" aria-label={"Explore " + p.name}>
                <Visual p={p} alternate={alternate[p.slug]} />
              </Link>
              {!full && <button className="switchView"
                aria-label={p.name + " · " + views[p.slug][Number(!!alternate[p.slug])]}
                onClick={() => flip(old => ({...old, [p.slug]: !old[p.slug]}))}>
                <RotateCcw size={15}/>{views[p.slug][Number(!!alternate[p.slug])]}
              </button>}
            </div>
            <Link className="caption" href={"/work/" + p.slug}>
              <div className="meta">
                {!full && "0" + (i + 1) + " / "}
                {p.slug === "cashflow" || p.slug === "portlix" ? (
                  <span className="ownership">DelighTech-owned app</span>
                ) : p.type}
              </div>
              <h3>
                {p.name}
                <ArrowUpRight />
              </h3>
              <p>{p.title}</p>
              {!full && (
                <p className="impact">{summaries[p.slug] ?? p.benefit}</p>
              )}
              <span className="caseLink">
                {p.image
                  ? "Explore the website"
                  : p.slug === "cashflow"
                    ? "Try the cashbook"
                    : p.slug === "portlix"
                      ? "Follow a client project"
                      : "See how it works"}{" "}
                <ArrowRight size={17} />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

function ConsoleDemo({ cash, step }: { cash: boolean; step: number }) {
  const rows = cash
    ? [
        ["Opening balance", "$420"],
        ["Counter sale", "+$85"],
        ["Supplies", "−$32"],
      ].slice(0, step + 1)
    : step === 2
      ? [
          ["Current hour", "124k"],
          ["Previous hour", "50k"],
          ["Observed", "14:00 UTC"],
        ]
      : [
          ["Volume spike", "+148%"],
          ["Price change", "+4%"],
          ["New activity", "12 events"],
        ].slice(0, step === 1 ? 1 : 3);
  return (
    <div className={"console " + (cash ? "" : "radar")}>
      <div>
        {cash ? <Wallet /> : <Activity />}
        {cash ? "Cashflow" : "Oracle"}
      </div>
      <small>
        {cash ? "Shop balance" : step === 2 ? "Volume comparison" : "Radar"}
      </small>
      <strong>
        {cash
          ? ["$420.00", "$505.00", "$473.00"][step]
          : ["3 alerts", "1 match", "2.48×"][step]}
      </strong>
      {rows.map(([label, v]) => (
        <div key={label}>
          {label}
          <b>{v}</b>
        </div>
      ))}
    </div>
  );
}
const captures = [
  [
    "Dashboard",
    "cash-current-dashboard",
    "A business owner can see the combined balance, then compare daily operations, online sales and petty cash without opening each book.",
  ],
  [
    "Dark mode",
    "cash-current-night",
    "The same balances, sorting and search stay in place when the workspace changes to dark mode.",
  ],
  [
    "Android",
    "cash-current-books",
    "Check the combined balance and money in or out at a glance. Search for the right cashbook or use the centre button to record money.",
  ],
  [
    "Entries",
    "cash-current-entry",
    "Separate Cash In and Cash Out actions help staff record the direction of a transaction in the selected book.",
  ],
  [
    "Reports",
    "cash-current-reports",
    "Choose a business, account and date range. Download a PDF to share or a CSV to work with the entries in a spreadsheet.",
  ],
];
function useWalkthrough(count: number) {
  const [index, move] = useState(0),
    [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const pause = () => {
      if (document.hidden) play(false);
    };
    document.addEventListener("visibilitychange", pause);
    const timer = setTimeout(() => {
      if (index === count - 1) play(false);
      else move(index + 1);
    }, 5500);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [index, count, playing]);
  function select(i: number) {
    play(false);
    move(i);
  }
  const control = (
    <button
      className="walk"
      onClick={() => {
        if (!playing && index === count - 1) move(0);
        play(!playing);
      }}
    >
      {playing ? (
        <>
          <Pause size={16} /> Pause tour
        </>
      ) : (
        <>
          <Play size={16} />{" "}
          {index > 0 && index < count - 1 ? "Resume tour" : "Play tour"}
        </>
      )}
    </button>
  );
  return { index, select, control };
}
export function CashflowScreens() {
  const { index, select, control } = useWalkthrough(captures.length);
  const [title, file, description] = captures[index];
  const mobile = index >= 2;
  const url = "/media/" + file + ".webp";
  return (
    <section className="captures" aria-label="Cashflow product screens">
      <div className="filters">
        {captures.map(([name], i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className={"captureFrame" + (mobile ? " portrait" : "")}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Open " + title + " full size in a new tab"}
        >
          <Image
            key={file}
            src={url}
            width={mobile ? 790 : 1440}
            height={mobile ? 1712 : 935}
            unoptimized
            loading="eager"
            alt={"Cashflow " + title}
          />
        </a>
        <div aria-live="polite">
          <div className="meta">Inside Cashflow</div>
          <p>{description}</p>
          {control}
          <a
            href={url}
            className="textlink"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open full size <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Tour({ p }: { p: Project }) {
  const { index: i, select: set, control } = useWalkthrough(p.steps.length),
    cash = p.slug === "cashflow",
    port = p.slug === "portlix",
    last = i === p.steps.length - 1;
  const labels = cash
    ? ["Record $85 sale", "Pay $32 for supplies"]
    : ["Filter by volume", "Inspect alert"];
  return (
    <section className="tour split">
      <div className={"art " + p.slug}>
        {port ? (
          <a
            href={"/media/" + screens[i] + ".webp"}
            target="_blank"
            rel="noopener noreferrer"
            className="phoneZoom"
            aria-label="Open full size Portlix screen"
          >
            <Phone index={i} />
          </a>
        ) : (
          <ConsoleDemo cash={cash} step={i} />
        )}
      </div>
      <div>
        <div className="meta">
          {port
            ? "Product walkthrough"
            : cash
              ? "Shop cashbook"
              : "Explore the radar"}{" "}
          &nbsp; {i + 1} / {p.steps.length}
        </div>
        <div aria-live="polite">
          <h2>{p.steps[i][0]}</h2>
          <p>{p.steps[i][1]}</p>
        </div>
        {port && control}
        {port && (
          <div className="filters steps">
            {p.steps.map(([title], n) => (
              <button
                key={title}
                aria-label={"Step " + (n + 1) + ", " + title}
                aria-pressed={n === i}
                onClick={() => set(n)}
              >
                {n + 1}
              </button>
            ))}
          </div>
        )}
        <div className="actions">
          {i > 0 && (
            <button
              className="back"
              aria-label="Previous step"
              onClick={() => set(i - 1)}
            >
              <ArrowLeft />
            </button>
          )}
          <button className="pill dark" onClick={() => set(last ? 0 : i + 1)}>
            {last ? "Start again" : port ? p.steps[i + 1][0] : labels[i]}
            {last ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </div>
    </section>
  );
}
export function WebsitePreview({ p }: { p: Project }) {
  const [mobile, set] = useState(false);
  const source =
    p.image?.replace("-desktop", "") +
    (mobile ? "-mobile" : p.category === "Author websites" ? "-desktop" : "");
  return (
    <section aria-label="Website preview">
      <div className={"art siteCapture " + p.slug}>
        <Image
          key={source}
          className={mobile ? "compact" : ""}
          src={"/media/" + source + ".webp"}
          alt={
            p.name +
            (mobile
              ? p.slug === "story"
                ? " service finder"
                : p.slug === "bookforge"
                  ? " cover portfolio"
                  : " on mobile"
              : " homepage")
          }
          width={mobile ? 410 : 1440}
          height={mobile ? 875 : 920}
          sizes={mobile ? "320px" : "92vw"}
          priority
        />
      </div>
      <div className="filters switch">
        <a
          className="textlink"
          target="_blank"
          rel="noopener noreferrer"
          href={"/media/" + source + ".webp"}
        >
          Full size <ArrowUpRight />
        </a>
        <button aria-pressed={!mobile} onClick={() => set(false)}>
          Desktop
        </button>
        <button aria-pressed={mobile} onClick={() => set(true)}>
          Mobile
        </button>
      </div>
    </section>
  );
}
export function EnquiryPrompt() {
  const query = useSearchParams();
  const service = Object.values(catalogue).find(item => item.type === query.get("type"));
  const project = projects.find(item => item.slug === query.get("project"))
    ?? spotlights.find(item => item.id === query.get("project"));
  const focus = query.get("focus");
  const example = focus !== null ? service?.examples[Number(focus)] : undefined;
  const [feedback, setFeedback] = useState("");
  const suggestion = example
    ? "I’d like to discuss this idea with you. " + example + "."
    : service
      ? service.label === "Improve an existing product"
        ? "I’d like to improve an existing product."
        : "I’d like to discuss " + service.label.replace(/^(Web|Mobile)/, word => word.toLowerCase()) + " with your team."
      : project
        ? "I have a project in mind similar to " + project.name + "."
        : "";
  if (!suggestion) return null;
  async function copy() {
    try {
      await navigator.clipboard.writeText(suggestion);
      setFeedback("Copied. Paste it into your enquiry.");
    } catch {
      setFeedback("Select the text above to copy it.");
    }
  }
  return (
    <div className="suggestion">
      <p>{suggestion}</p>
      <button type="button" onClick={copy}>Copy opening line</button>
      <span aria-live="polite">{feedback}</span>
    </div>
  );
}
