"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X, MousePointer2, RotateCcw } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { spotlights, type Spotlight } from "@/lib/spotlights";
import s from "./spotlights.module.css";

const Experience = dynamic(() => import("./spotlight-demo"), {
  loading: () => <div role="status" className={s.loading}>Opening project…</div>,
});

function palette(project: Spotlight) {
  return { "--tint": project.accent, "--deep": project.ink } as CSSProperties;
}

function ProjectDialog({ item, video, dismiss }: {
  item: Spotlight; video: boolean; dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [watch, toggle] = useState(video);
  const [version, reset] = useState(0);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby="spotlight-name" className={s.modal}
      onCancel={dismiss} onClick={e => { if (e.target === dialog.current) dismiss(); }} style={palette(item)}>
      <div className={s.shell}>
        <div className={s.top}>
          <strong id="spotlight-name">{item.name}</strong>
          <button onClick={dismiss} aria-label="Close project"><X /></button>
        </div>
        <div className={s.tabs}>
          <button aria-pressed={!watch} onClick={() => toggle(false)}><MousePointer2 size={16}/> Try it</button>
          <button aria-pressed={watch} onClick={() => toggle(true)}><Play size={15}/> Watch film</button>
          {!watch && <button aria-label="Restart demo" onClick={() => reset(version + 1)}><RotateCcw size={17}/></button>}
        </div>
        {watch ? (
          <video className={s.movie} controls playsInline muted autoPlay
            poster={"/spotlights/" + item.id + ".webp"}
            aria-label={item.name + " · silent product walkthrough"}
            src={"/spotlights/" + item.id + ".mp4"} />
        ) : <Experience key={version} item={item} />}
        <div className={s.bottom}>
          <p>{item.benefit}</p>
          <Link href={"/start?project=" + item.id} onClick={dismiss}>Plan a similar project <ArrowUpRight size={18}/></Link>
        </div>
      </div>
    </dialog>
  );
}

export function Spotlights({ full = false }: { full?: boolean }) {
  const [open, setOpen] = useState<{ item: Spotlight; video: boolean }>();
  const rail = useRef<HTMLDivElement>(null);
  function slide(direction: number) {
    const el = rail.current!;
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    const max = el.scrollWidth - el.clientWidth;
    const end = direction > 0 && el.scrollLeft >= max - 2;
    const start = direction < 0 && el.scrollLeft < 2;
    el.scrollTo({ left: end ? 0 : start ? max : el.scrollLeft + direction * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <section id="spotlight" aria-labelledby="spot-title" className={s.section}>
      <div className={s.head}>
        <div><div className={s.kicker}>Project spotlights</div>
          <h2 id="spot-title">Take a <em>test drive.</em></h2>
        </div>
        {!full && <div className={s.arrows}>
          <button onClick={() => slide(-1)} aria-label="Previous spotlight"><ArrowLeft/></button>
          <button onClick={() => slide(1)} aria-label="Next spotlight"><ArrowRight/></button>
        </div>}
      </div>
      <div className={full ? s.grid : s.rail} ref={rail}>
        {spotlights.map(item => (
          <article className={s.card} key={item.id} style={palette(item)}>
            <button className={s.cover} aria-label={"Try " + item.name} onClick={() => setOpen({ item, video: false })}>
              <Image src={"/spotlights/" + item.id + ".webp"} alt="" fill unoptimized />
              <span>{item.type}</span>
              <strong>{item.name}</strong>
            </button>
            <p>{item.benefit}</p>
            <div className={s.actions}>
              <button onClick={() => setOpen({ item, video: false })} aria-label={"Open " + item.name + " demo"}>Try demo <ArrowUpRight size={17}/></button>
              <button onClick={() => setOpen({ item, video: true })} aria-label={"Watch " + item.name + " walkthrough"}><Play size={14} fill="currentColor"/> Watch film</button>
            </div>
          </article>
        ))}
      </div>
      {open && <ProjectDialog {...open} dismiss={() => setOpen(undefined)} />}
    </section>
  );
}
