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
      <g className={styles.tail}>
        <path
          d="M156 98L234 118L239 128Q237 136 223 134L162 122Z"
          fill="#52627e"
        />
        <path d="M171 102L222 121L215 132L167 116" fill="#212d48" />
        <path d="M170 99L238 118L232 124L174 113" fill="#aebed6" />
      </g>
      <g
        className={styles.feet}
        stroke="#ed8b65"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M131 126L128 143L118 146M128 143L134 146M154 126L150 143L141 146M150 143L158 146" />
      </g>
      <g className={styles.far}>
        <path
          d="M137 103Q86 59 110 7L120 27L126 10L133 34L143 16L143 46L157 29L154 83Z"
          fill="#9baaca"
        />
      </g>
      <path
        d="M95 76C90 94 84 103 96 120C112 144 167 140 193 112C176 83 123 69 95 76"
        fill="url(#plume)"
      />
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
      <g className={styles.eye}>
        <circle cx="101" cy="55" r="7.7" fill="#20263a" />
        <circle cx="101" cy="55" r="6.4" fill="#ffb849" />
        <circle cx="100" cy="55" r="4.5" fill="#141526" />
        <circle cx="98.5" cy="53" r="1.8" fill="white" />
      </g>
      <g className={styles.note}>
        <path
          d="M69 67L19 111M69 67L89 111"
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
      <path
        d="M91 56Q78 56 66 68L89 66L94 61"
        fill="#35354b"
        stroke="#edceaa"
        strokeWidth="1"
      />
      <path d="M78 60Q80 51 89 55L92 60L80 62" fill="#fbf5e7" />
      <g className={styles.fold}>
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
      <g className={styles.wing}>
        <path
          d="M127 99Q133 70 154 57Q189 42 222 2Q224 19 206 36L232 16Q231 32 211 47L233 36Q230 54 205 64L225 60Q219 75 196 80L210 82Q205 92 180 94Q174 109 143 110Z"
          fill="url(#flight)"
        />
        <path
          d="M143 94Q163 73 205 36M154 96L211 47M165 96L205 64M176 95L196 80"
          stroke="#4e607b"
          opacity=".55"
          strokeWidth="2"
        />
        <path
          d="M126 99Q139 65 172 51Q168 64 159 72Q173 70 181 64Q177 80 158 83L177 80Q165 106 126 99"
          fill="#bdcce1"
        />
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
  const [hidden, hide] = useState(false);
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
        if (sessionStorage.getItem("pip-dismissed")) return;
        if (!project) {
          welcome(localStorage.getItem("pip-visited") === "yes");
          localStorage.setItem("pip-visited", "yes");
        }
      } catch {}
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
  useEffect(() => {
    if (!visible || hidden || project) return;
    const perch = document.getElementById("pip-perch");
    let frame = 0;
    const contact = document.getElementById("pip-contact");
    const work = document.getElementById("pip-work");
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
      const next = end < innerHeight - 30 && end > 90
        ? "contact"
        : innerWidth >= 1100 && preview > 150 && preview < innerHeight * 0.55
        ? "work"
        : inTree
        ? "tree"
        : scrollY < (current === "studio" ? 120 : 55)
          ? "studio"
          : "away";
      if (next === current) return;
      current = next;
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
  }, [visible, hidden, project]);

  const interrupted = useRef<{
    bird: HTMLButtonElement;
    pose: Keyframe;
  } | null>(null);
  useLayoutEffect(() => {
    const host = section.current,
      bird = trigger.current;
    if (!host || !bird || project || !scene) return;
    const leaving = scene === "away";
    const tree = !!branch;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => {
      host.hidden = leaving;
      host.classList.remove(styles.flying, styles.outbound);
    };
    if (leaving && host.hidden) return;
    host.hidden = false;
    if (reduced.matches) {
      finish();
      return;
    }
    const previous =
      interrupted.current?.bird === bird ? interrupted.current.pose : null;
    interrupted.current = null;
    if (!tree && !leaving && !previous) {
      // Replay the original entrance only on returning to the studio.
      host.classList.remove(styles.flying, styles.outbound);
      return;
    }
    const bounds = bird.getBoundingClientRect();
    const distance = tree
      ? Math.min(innerWidth * 0.23, 325)
      : innerWidth - bounds.left;
    const altitude = tree
      ? Math.min(148, innerWidth * 0.17)
      : Math.min(240, innerHeight * 0.3);
    const pose = (
      x: number,
      y: number,
      angle: number,
      size: number,
      opacity: number,
      offset: number,
    ) => ({
      transform:
        "translate3d(" +
        x * distance +
        "px," +
        y * altitude +
        "px,0) rotate(" +
        angle +
        "deg) scale(" +
        size +
        ")",
      opacity,
      offset,
    });
    const sign = tree ? -1 : 1;
    const path: Keyframe[] = leaving
      ? [
          pose(0, 0, 0, 1, 1, 0),
          pose(sign * 0.05, -0.27, -sign * 13, 0.98, 1, 0.18),
          pose(sign * 0.38, -0.64, sign * 3, 0.8, 1, 0.49),
          pose(sign * 0.78, -0.85, -sign * 6, 0.45, 0.78, 0.78),
          pose(sign * 1.14, -1.32, -sign * 10, 0.15, 0, 1),
        ]
      : [
          pose(0.91, 1.34, 14, 0.1, 0, 0),
          pose(0.84, 0.96, 15, 0.25, 0.86, 0.21),
          pose(0.63, 0.08, 14, 0.49, 1, 0.43),
          pose(0.3, -0.59, 3, 0.77, 1, 0.64),
          pose(0.15, -0.54, -4, 0.88, 1, 0.75),
          pose(0.045, -0.23, -5, 0.98, 1, 0.89),
          pose(0, 0, 0, 1, 1, 1),
        ];
    host.classList.add(styles.flying);
    host.classList.toggle(styles.outbound, leaving && !tree);
    // Keep the current pose when the visitor reverses midway through a flight.
    const route = previous ? [previous, path[path.length - 1]] : path;
    const flight = bird.animate(route, {
      duration: previous ? 1350 : leaving ? 1850 : 2900,
      easing: "cubic-bezier(.36,.10,.52,1)",
    });
    flight.onfinish = finish;
    const skip = () => flight.finish();
    reduced.addEventListener("change", skip);
    bird.addEventListener("focus", skip);
    return () => {
      bird.removeEventListener("focus", skip);
      reduced.removeEventListener("change", skip);
      if (flight.playState === "running") {
        const { transform, opacity } = getComputedStyle(bird);
        interrupted.current = { bird, pose: { transform, opacity, offset: 0 } };
      }
      flight.onfinish = null;
      flight.cancel();
    };
  }, [scene, branch, visible, hidden, project]);
  if (!visible || hidden) return null;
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
        inert={scene === "away"}
      >
        <button
          ref={trigger}
          className={styles.bird}
          aria-label="Click me — find a starting point for your project"
          aria-haspopup="dialog"
          onClick={() => panel.current?.showModal()}
        >
          <Pigeon note={scene === "contact" ? "Say hi" : returning ? "Hi again" : "Click me"} />
        </button>
        <button
          className={styles.dismiss}
          aria-label="Dismiss pigeon"
          onClick={() => {
            hide(true);
            try {
              sessionStorage.setItem("pip-dismissed", "1");
            } catch {}
          }}
        >
          <X size={15} />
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
