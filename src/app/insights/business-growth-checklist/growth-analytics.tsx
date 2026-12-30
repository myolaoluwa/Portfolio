"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  growthAnalyticsAvailable,
  growthAnalyticsChoiceKey,
  trackGrowthEvent,
} from "@/lib/growth-analytics";
import styles from "./growth-analytics.module.css";

type Choice = "granted" | "denied" | null;

export function GrowthAnalytics() {
  const [available, setAvailable] = useState(false);
  const [choice, setChoice] = useState<Choice>(null);
  const [editing, setEditing] = useState(false);
  const viewAttempted = useRef(false);

  useEffect(() => {
    if (!growthAnalyticsAvailable()) return;
    try {
      const raw = localStorage.getItem(growthAnalyticsChoiceKey);
      const value = raw === "granted" || raw === "denied" ? raw : null;
      queueMicrotask(() => { setAvailable(true); setChoice(value); });
    } catch { /* No storage, no collection or prompt. */ }
    const onStorage = (event: StorageEvent) => {
      if (event.key !== growthAnalyticsChoiceKey && event.key !== null) return;
      setChoice(event.newValue === "granted" || event.newValue === "denied" ? event.newValue : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!available || choice !== "granted") return;
    if (!viewAttempted.current) viewAttempted.current = trackGrowthEvent("growth_checklist_view");
    const click = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const anchor = event.target instanceof Element ? event.target.closest("main a[data-growth-event]") : null;
      const name = anchor?.getAttribute("data-growth-event");
      if (name) trackGrowthEvent(name);
    };
    // Capture navigational clicks without preventing or delaying the visitor.
    document.addEventListener("click", click, true);
    document.addEventListener("auxclick", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("auxclick", click, true);
    };
  }, [available, choice]);

  function save(value: Exclude<Choice, null>) {
    try {
      localStorage.setItem(growthAnalyticsChoiceKey, value);
      setChoice(value);
      setEditing(false);
    } catch {
      setChoice("denied");
      setAvailable(false);
    }
  }

  if (!available) return null;
  return <aside className={styles.panel} aria-label="Optional checklist analytics">
    {choice && !editing ? <button className={styles.settings} type="button" onClick={() => setEditing(true)}>Checklist analytics preferences</button> : <>
      <div>
        <strong>Help us improve this free checklist (optional).</strong>
        <p>With your permission, we measure this page’s visits, broad traffic source and clicks to the PDF, newsletter form or project enquiry using Umami. We do not send your answers, email, full URLs or form contents. The provider receives ordinary network information, including your IP address. You can decline and still use everything. This choice is separate from your email subscription. <Link href="/privacy">Privacy notice</Link>.</p>
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => save("granted")}>Allow checklist analytics</button>
        <button type="button" onClick={() => save("denied")}>{choice === "granted" ? "Turn analytics off" : "Decline"}</button>
      </div>
    </>}
  </aside>;
}
