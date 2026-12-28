"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Globe,
  PanelsTopLeft,
  Smartphone,
  Layers,
  Workflow,
  Clapperboard,
  Wrench,
  Mail,
} from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./courier.module.css";
import { flyPip, type FlightMemory } from "./pip-flight";

import {
  catalogue,
  offerKeys,
  briefPath,
  type OfferKey,
} from "@/lib/catalogue";
import { projects } from "@/lib/projects";
const icons = {
  "business-websites": Globe,
  "web-applications": PanelsTopLeft,
  "mobile-apps": Smartphone,
  "saas-products": Layers,
  "ai-automation": Workflow,
  "ugc-video": Clapperboard,
  "ongoing-improvements": Wrench,
};
function FlightWing({ near }: { near: boolean }) {
  return (
    <g data-wing={near ? "near" : "far"} className={styles.wing}>
      <path fill={near ? "url(#flight)" : "#6d809e"} />
      <path fill={near ? "#354563" : "#243553"} stroke="#bdcbe0" strokeWidth=".7" />
      <path fill={near ? "#b2c4dd" : "#879aba"} />
      <path stroke={near ? "#526580" : "#455671"} strokeWidth="4" strokeLinecap="round" />
      <path stroke="#edf6ff" strokeWidth="1.4" opacity=".7" />
    </g>
  );
}

const letters = ["Click me", "For you", "Open me", "Curious?", "Say hi", "An idea?", "New mail", "Peek in"];
let nextLetter = 0;
function deliverLetter() {
  try {
    const saved = localStorage.getItem("pip-visited");
    if (saved === "yes") nextLetter = 1;
    else if (saved && /^\d+$/.test(saved)) nextLetter = Number(saved) % letters.length;
  } catch {}
  const note = letters[nextLetter];
  nextLetter = (nextLetter + 1) % letters.length;
  try {
    localStorage.setItem("pip-visited", String(nextLetter));
  } catch {}
  return note;
}

function FrontPigeon() {
  return (
    <g data-part="front" className={styles.front}>
      <defs>
        <radialGradient id="crown" cx=".36" cy=".18" r=".82">
          <stop stopColor="#9cb1ca" />
          <stop offset=".38" stopColor="#556d8a" />
          <stop offset=".71" stopColor="#314462" />
          <stop offset="1" stopColor="#16293e" />
        </radialGradient>
      </defs>
      <g data-part="span" className={styles.wing}>
        <g id="pip-primary">
          <path fill="url(#flight)" />
          <path fill="#354563" stroke="#bdcbe0" strokeWidth=".8" />
          <path fill="url(#plume)" />
          <path stroke="#40516e" strokeWidth="4" />
          <path stroke="#ecf7ff" strokeWidth="2" />
        </g>
        <use href="#pip-primary" transform="translate(280 0) scale(-1 1)" />
      </g>
      <path data-part="talons" d="M124 121L123 142L112 146M123 142L129 146M156 121L157 142L168 146M157 142L151 146"
        stroke="#fa9875" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M108 60C77 81 94 137 140 137C186 137 203 81 172 60Z" fill="url(#plume)" />
      <g data-part="resting">
      {[false,true].map(right => (
        <g key={String(right)} transform={right ? "translate(280 0) scale(-1 1)" : undefined}>
          <path d="M115 59C94 55 79 72 79 95Q77 115 69 122Q95 124 110 102Z" fill="url(#plume)" />
          <path d="M80 86Q87 97 103 98L101 105Q88 105 79 94ZM78 99Q87 109 97 110L91 116Q81 114 76 108ZM71 119L89 118L69 123Z" fill="#354561" />
          <path d="M85 79Q92 62 108 65M86 85Q93 92 98 83" stroke="#e1f0ff" strokeWidth="2" />
        </g>
      ))}
      </g>
      <path d="M113 39Q114 56 103 70C92 91 121 104 140 108C159 104 188 91 177 70Q166 56 167 39Z" fill="url(#throat)" />
      <path d="M108 71Q119 80 127 77M172 71Q161 80 153 77M109 79Q118 86 126 84M171 79Q162 86 154 84"
        stroke="#acffe5" opacity=".58" strokeWidth="2" />
      <path d="M108 40C108 -1 172 -1 172 40C172 57 154 67 140 67C126 67 108 57 108 40" fill="url(#crown)" />
      <path d="M113 27Q127 3 155 15Q129 7 113 27" fill="#d9f5ff" />
      <g className={styles.gaze}>
        {[122,158].map(x => (
          <g key={x}>
            <circle cx={x} cy="39" r="9" fill="#172336" />
            <circle cx={x} cy="39" r="7.5" fill="#ffb849" />
            <circle cx={x} cy="39" r="5.5" fill="#121523" />
            <circle cx={x-2} cy="36.8" r="2.2" fill="white" />
          </g>
        ))}
      </g>
      <path d="M130 51Q140 41 150 51L140 65Z" fill="#263046" stroke="#edceaa" strokeWidth="1.5" />
      <path d="M130 51Q132 42 140 46Q148 42 150 51Q140 48 130 51" fill="#fff4dc" />
      <path d="M133 52L140 51L140 61Z" fill="#65718b" />
    </g>
  );
}

function Pigeon({ note }: { note: string }) {
  return (
    <svg viewBox="0 0 248 190" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="plume" x2=".4" y2="1">
          <stop stopColor="#fbfcff" />
          <stop offset=".44" stopColor="#c1ccde" />
          <stop offset="1" stopColor="#576581" />
        </linearGradient>
        <linearGradient id="throat" x1=".15" y1="0" x2=".84" y2="1">
          <stop stopColor="#728498" />
          <stop offset=".32" stopColor="#31476a" />
          <stop offset=".5" stopColor="#25aca2" />
          <stop offset=".64" stopColor="#456183" />
          <stop offset=".78" stopColor="#895690" />
          <stop offset="1" stopColor="#a9b4cf" />
        </linearGradient>
        <linearGradient id="flight" x1=".1" y1=".9" x2=".9" y2=".15">
          <stop stopColor="#acbdd8" />
          <stop offset=".55" stopColor="#f5f5ef" />
          <stop offset=".75" stopColor="#8597af" />
          <stop offset="1" stopColor="#293452" />
        </linearGradient>
        <linearGradient id="letter" x2=".6" y2="1">
          <stop stopColor="#f1ffc5" />
          <stop offset="1" stopColor="#cef379" />
        </linearGradient>
      </defs>
      <g data-part="profile" className={styles.profile}>
        <g data-part="tail" className={styles.tail}>
          <path
            d="M156 98L234 118L239 128Q237 136 223 134L162 122Z"
            fill="#52627e"
          />
          <path d="M171 102L222 121L215 132L167 116" fill="#212d48" />
          <path d="M170 99L238 118L232 124L174 113" fill="#aebed6" />
        </g>
        <g
          data-part="feet" className={styles.feet}
          stroke="#ed8b65"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M131 126L128 143L118 146M128 143L134 146M154 126L150 143L141 146M150 143L158 146" />
        </g>
        <FlightWing near={false} />
        <path
          d="M95 76C90 94 84 103 96 120C112 144 167 140 193 112C176 83 123 69 95 76"
          fill="url(#plume)"
        />
        <g data-part="head">
        <path
          d="M85 62C80 32 126 26 131 52C134 70 139 72 158 83C146 95 123 109 97 102C86 98 97 79 85 62"
          fill="url(#throat)"
        />
        <path d="M86 55Q92 31 119 41Q98 37 86 55" fill="#efffff" />
        <path
          d="M93 74Q103 85 121 78M94 81Q107 94 128 84M101 94Q113 100 124 94"
          stroke="#b5f4dd"
          strokeOpacity=".55"
          strokeWidth="1.5"
        />
        <g>
          <circle cx="101" cy="55" r="7.7" fill="#20263a" />
          <circle cx="101" cy="55" r="6.4" fill="#ffb849" />
          <circle cx="100" cy="55" r="4.5" fill="#141526" />
          <circle cx="98.5" cy="53" r="1.8" fill="white" />
        </g>
        <path
          d="M91 56Q78 56 66 68L89 66L94 61"
          fill="#35354b"
          stroke="#edceaa"
          strokeWidth="1"
        />
        <path d="M78 60Q80 51 89 55L92 60L80 62" fill="#fbf5e7" />
        </g>
        <g data-part="fold">
          <path
            d="M126 104Q132 77 158 82Q185 84 214 119Q171 120 151 116Q128 114 126 104"
            fill="url(#plume)"
          />
          <path
            d="M151 114Q176 103 166 87L174 91Q185 103 161 116ZM169 117Q187 107 181 96L188 101Q196 110 181 118ZM189 118L197 109L214 119"
            fill="#39455f"
          />
          <path
            d="M131 96Q146 81 164 90M133 100Q149 112 162 97"
            stroke="#f4fbff"
            strokeWidth="2"
            opacity=".75"
          />
        </g>
        <FlightWing near />
      </g>
      <FrontPigeon />
      <g data-part="note" className={styles.note}>
        <path
          d="M55 80L19 106M55 80L89 106"
          stroke="#fdd89b"
          strokeWidth="1.8"
        />
        <rect x="3" y="105" width="105" height="48" rx="7" fill="#829e42" />
        <rect
          x="3"
          y="103"
          width="105"
          height="47"
          rx="7"
          fill="url(#letter)"
          stroke="#f0ffba"
          strokeWidth="1.6"
        />
        <path
          d="M7 106L55 126L104 106M6 148L27 135M105 148L84 135"
          stroke="#667e30"
          opacity=".25"
        />
        <text
          x="55"
          y="133"
          textAnchor="middle"
          fill="#111d18"
          fontSize="20"
          fontWeight="700"
          letterSpacing="-.9"
        >
          {note}
        </text>
      </g>
    </svg>
  );
}

type ProjectHint = { name: string; slug: string; image?: string };
export function Courier({ project }: { project?: ProjectHint }) {
  const [returning, welcome] = useState(false);
  const [goal, setGoal] = useState("");
  const [visible, show] = useState(false);
  const [choice, choose] = useState<OfferKey | null>(null);
  const [note, setNote] = useState(letters[0]);
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const section = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const tip = project
    ? projects.find((item) => item.slug === project.slug)?.steps[0][1]
    : null;
  const answer = choice ? catalogue[choice] : null;
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const elapsed =
      nav && new URL(nav.name).pathname === "/" ? performance.now() : 0;
    function arrive() {
      try {
        welcome(localStorage.getItem("pip-visited") !== null);
      } catch {}
      if (project) setNote(deliverLetter());
      show(true);
    }
    const timer = setTimeout(() => {
      if (!project && document.querySelector("script[data-playing] + [data-studio-intro]")) {
        window.addEventListener("studio-intro-end", arrive, { once: true });
      } else {
        arrive();
      }
    }, Math.max(0, 3000 - elapsed));
    return () => {
      clearTimeout(timer);
      window.removeEventListener("studio-intro-end", arrive);
    };
  }, [project]);
  // Only change scenes at the edges. The scenery owns Pip's position, and
  // the flight clock runs independently of how fast someone scrolls.
  type Scene = "studio" | "tree" | "contact" | "work" | "away";
  const [scene, setScene] = useState<Scene | null>(null);
  const [branch, setBranch] = useState<HTMLElement | null>(null);
  const [workDeparture, setWorkDeparture] = useState(false);
  useEffect(() => {
    if (!visible || project) return;
    const perch = document.getElementById("pip-perch");
    let frame = 0;
    const contact = document.getElementById("pip-contact");
    const work = document.getElementById("pip-work");
    const workSection = document.getElementById("work");
    let current: Scene = "away";
    const check = () => {
      frame = 0;
      if (panel.current?.open) return;
      const y = perch?.getBoundingClientRect().top;
      const inTree =
        y !== undefined &&
        y > innerHeight * (current === "tree" ? 0.2 : 0.32) &&
        y < innerHeight * (current === "tree" ? 0.93 : 0.82);
      const end = contact?.getBoundingClientRect().top ?? Infinity;
      const preview = work?.getBoundingClientRect().top ?? Infinity;
      const selectedWorkTop = workSection?.getBoundingClientRect().top ?? Infinity;
      const waitingAtStudio = current === "studio" &&
        (workSection ? selectedWorkTop > 0 : scrollY < 120);
      const next = waitingAtStudio
        ? "studio"
        : end < innerHeight - 30 && end > 90
        ? "contact"
        : innerWidth >= 1100 && selectedWorkTop > 0 && preview > 150 && preview < innerHeight * 0.55
        ? "work"
        : inTree
        ? "tree"
        : scrollY < 55
          ? "studio"
          : "away";
      if (next === current) return;
      setWorkDeparture(current === "studio" && next === "away" &&
        selectedWorkTop <= 0 && (workSection?.getBoundingClientRect().bottom ?? 0) > 0);
      current = next;
      if (next !== "away") setNote(deliverLetter());
      if (next !== "away") setBranch(next === "tree" ? perch : next === "contact" ? contact : next === "work" ? work : null);
      setScene(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const dialog = panel.current;
    dialog?.addEventListener("close", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      dialog?.removeEventListener("close", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [visible, project]);

  const flights = useRef<FlightMemory>({ visits: {}, facing: -1 });
  useLayoutEffect(() => {
    const host = section.current;
    const bird = trigger.current;
    if (!host || !bird || project || !scene) return;
    return flyPip(host, bird, scene, flights.current);
  }, [scene, branch, visible, project]);
  if (!visible) return null;
  function switchChoice(key: OfferKey | null) {
    const index = choice ? offerKeys.indexOf(choice) : 0;
    setGoal("");
    choose(key);
    requestAnimationFrame(() => {
      if (!panel.current?.open) return;
      panel.current.scrollTop = 0;
      (key ? back.current : options.current[index])?.focus({
        preventScroll: true,
      });
    });
  }
  const carrier =
    !scene && !project ? null : (
      <div
        ref={section}
        className={
          styles.carrier +
          (branch
            ? " " + styles.station + " " + styles.perched
            : project
              ? " " + styles.station + " " + styles.project
              : "")
        }
        data-work-departure={workDeparture ? "" : undefined}
        inert={scene === "away"}
      >
        <button
          ref={trigger}
          className={styles.bird}
          data-pip=""
          aria-label={note + " — open Pip’s project guide"}
          aria-haspopup="dialog"
          onClick={() => panel.current?.showModal()}
        >
          <Pigeon note={note} />
        </button>
      </div>
    );
  return (
    <>
      {branch ? createPortal(carrier, branch) : carrier}
      <dialog
        ref={panel}
        className={styles.panel}
        aria-labelledby="letter-heading"
        onClose={() => {
          choose(null);
          setGoal("");
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) panel.current?.close();
        }}
      >
        <div className={styles.postcard}>
          <div className={styles.stamp}>
            <span>Pip / DelighTech</span>
            <span>Air mail</span>
          </div>
          <div className={styles.paper}>
            <button
              className={styles.close}
              aria-label="Close project guide"
              onClick={() => panel.current?.close()}
            >
              <X size={21} />
            </button>
            {choice && answer ? (
              <div className={styles.answer}>
                <button
                  ref={back}
                  className={styles.back}
                  onClick={() => switchChoice(null)}
                >
                  <ArrowLeft size={18} />
                  All services
                </button>
                <h2 id="letter-heading">{answer.title}</h2>
                <p>{answer.tip}</p>
                <label className={styles.purpose}>
                  Choose a starting point
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  >
                    <option value="">I’ll describe my own idea</option>
                    {answer.examples.map((example, i) => (
                      <option key={example} value={i}>
                        {example}
                      </option>
                    ))}
                  </select>
                </label>
                {goal !== "" && <p>{answer.examples[Number(goal)]}</p>}
                <Link
                  className="pill dark"
                  href={
                    briefPath(choice) + (goal !== "" ? "&focus=" + goal : "")
                  }
                >
                  Start my brief <ArrowUpRight />
                </Link>
                <Link className="textlink" href={"/services/" + choice}>
                  View service details <ArrowRight />
                </Link>
                {"sample" in answer && (
                  <Link className="textlink" href={"/work/" + answer.sample}>
                    See {projects.find((p) => p.slug === answer.sample)?.name}
                    <ArrowRight />
                  </Link>
                )}
              </div>
            ) : (
              <>
                <div className={styles.kicker}>
                  <Mail size={15} /> {returning ? "Welcome back to the Idea Room" : "The Idea Room"}
                </div>
                <h2 id="letter-heading">
                  What’s on <em>your mind?</em>
                </h2>
                {tip && <p>{tip}</p>}
                {scene === "contact" && <Link className="pill dark" href="/start">Send your idea <ArrowUpRight /></Link>}
                {project && (
                  <Link
                    className="textlink"
                    href={"/start?project=" + project.slug}
                  >
                    Build something like {project.name} <ArrowUpRight />
                  </Link>
                )}
                <div className={styles.choices}>
                  {offerKeys.map((key, i) => {
                    const Icon = icons[key];
                    return (
                      <button
                        key={key}
                        ref={(node) => {
                          options.current[i] = node;
                        }}
                        onClick={() => switchChoice(key)}
                      >
                        <Icon size={19} />
                        {catalogue[key].label}
                        <ArrowUpRight size={18} />
                      </button>
                    );
                  })}
                </div>
                <Link className={styles.unsure} href="/start">
                  Still figuring it out? <strong>Talk to us</strong>
                </Link>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
