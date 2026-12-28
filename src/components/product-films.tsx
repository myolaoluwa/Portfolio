"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type SyntheticEvent } from "react";
import { ArrowUpRight, Play, Film } from "lucide-react";
import styles from "./product-films.module.css";

function pauseOthers(event: SyntheticEvent<HTMLVideoElement>) {
  document
    .querySelectorAll<HTMLVideoElement>("video[data-studio-film]")
    .forEach((player) => {
      if (player !== event.currentTarget && !player.paused) player.pause();
    });
}
const films = [
  {
    id: "cashflow",
    title: "Cashflow",
    duration: "0:50",
    category: "Business bookkeeping",
    copy: "Follow a shop owner from a cashbook to a team report. See how sales and expenses explain the balance at the end of the day.",
  },
  {
    id: "nomi",
    title: "Nomi",
    duration: "2:53",
    category: "Digital payments · Product collaboration",
    copy: "What if the money for a coffee is split across several tokens? Watch Nomi combine wallet balances into one payment while respecting the buyer’s spending limits.",
  },
];

export function ProductFilms({ cashOnly = false }: { cashOnly?: boolean }) {
  const [active, setActive] = useState("");
  const [failed, setFailed] = useState("");
  return (
    <section
      id="films"
      className={styles.cinema}
      aria-labelledby="films-heading"
    >
      <div className={styles.head}>
        <div>
          <div className={styles.label}>
            <Film size={16} /> {cashOnly ? "Product film" : "Screening room"}
          </div>
          <h2 id="films-heading">
            {cashOnly ? "Cashflow in action" : "SaaS product films"}
          </h2>
        </div>
        {!cashOnly && (
          <Link href="/start?type=SaaS%20product">
            Plan a SaaS product <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
      <div className={cashOnly ? styles.single : styles.grid}>
        {films
          .slice(0, cashOnly ? 1 : 2)
          .map(({ id, title, duration, category, copy }) => {
            const url = "/media/" + id + "-product.mp4";
            const poster = "/media/" + id + "-film.webp";
            return (
              <article key={id} id={id + "-film"}>
                <div className={styles.frame}>
                  {active === id ? (
                    <video
                      data-studio-film
                      onPlay={pauseOthers}
                      key={id}
                      aria-label={title + " product film"}
                      poster={poster}
                      controls
                      autoPlay
                      playsInline
                      src={url}
                      ref={(node) => {
                        node?.focus({ preventScroll: true });
                      }}
                      onError={() => setFailed(id)}
                    >
                      <track
                        kind="captions"
                        src={"/media/" + id + "-en.vtt"}
                        srcLang="en"
                        label="English"
                      />
                    </video>
                  ) : (
                    <button
                      type="button"
                      aria-label={
                        "Play " + title + " product film, " + duration
                      }
                      onClick={() => {
                        setFailed("");
                        setActive(id);
                      }}
                    >
                      <Image src={poster} alt="" fill unoptimized />
                      <span className={styles.play}>
                        <Play size={20} fill="currentColor" />
                      </span>
                      <span className={styles.time}>{duration}</span>
                    </button>
                  )}
                </div>
                <div>
                  {failed === id && (
                    <p role="alert">
                      Playback unavailable.{" "}
                      <a href={url}>Open the film directly</a>
                    </p>
                  )}
                  <div className={styles.category}>{category}</div>
                  <h3>
                    <Link href={"/films/" + id}>
                      {cashOnly ? "From daily entries to reports" : title} <ArrowUpRight size={22} />
                    </Link>
                  </h3>
                  <p>{copy}</p>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}

export function ProductUGC({ featured = false, compact = false }: { featured?: boolean; compact?: boolean }) {
  const Heading = featured ? "h3" : "h2";
  const [started, start] = useState(false);
  const [failed, fail] = useState(false);
  const url = "/media/vellune-product.mp4",
    poster = "/media/vellune-film.webp";
  return (
    <section
      className={[styles.ugc, featured && styles.featured, compact && styles.compact].filter(Boolean).join(" ")}
      id="ugc"
      aria-labelledby="ugc-heading"
    >
      <div className={styles.ugcCopy}>
        <div className={styles.label}>
          {featured ? "04 /" : <Film size={16} />} Product UGC · Skincare
        </div>
        <Heading id="ugc-heading">
          <Link href="/films/vellune">Vellune <em>Dew Veil</em></Link>
        </Heading>
        <p>
          See how Dew Veil fits into a morning routine, from the first touch of
          cream to the finish on skin.
        </p>
        <Link className="pill dark" href="/start?type=UGC%20video">
          Plan a product video <ArrowUpRight />
        </Link>
      </div>
      <div className={styles.screen}>
        <div className={styles.frame}>
          {!started ? (
            <button
              type="button"
              aria-label="Play Vellune Dew Veil skincare film, 40 seconds"
              onClick={() => start(true)}
            >
              <Image src={poster} alt="" fill unoptimized />
              <span className={styles.play}>
                <Play size={20} fill="currentColor" />
              </span>
              <span className={styles.time}>0:40</span>
            </button>
          ) : (
            <video
              data-studio-film
              onPlay={pauseOthers}
              aria-label="Vellune Dew Veil morning routine"
              controls
              playsInline
              autoPlay
              poster={poster}
              src={url}
              onLoadedMetadata={(e) => {
                e.currentTarget.focus({ preventScroll: true });
              }}
              onError={() => fail(true)}
            >
              <track
                kind="captions"
                src="/media/vellune-en.vtt"
                label="English"
                srcLang="en"
              />
            </video>
          )}
        </div>
        {failed && (
          <p role="alert">
            Playback unavailable. <a href={url}>Open video directly</a>
          </p>
        )}
      </div>
    </section>
  );
}
