"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { OfferKey } from "@/lib/catalogue";
import { projects } from "@/lib/projects";
import { demos } from "./labs";
import s from "./service-preview.module.css";

const sites = [
  ["Real estate", "pavilion", "Bay House", "Sea views · 3 bedrooms", "View property", "Two terraces, an open kitchen and direct beach access."],
  ["Booking", "city", "A city escape", "Two nights · Two guests", "See availability", "Friday to Sunday · Two rooms available"],
  ["Shop", "vellune-film", "Dew Veil", "Vellune · AI-generated campaign", "Add to bag", "1 item in your bag · Dew Veil"],
  ["Business", "story", "The Story House", "Publishing services", "See services", "Editing, book design and publishing support"],
];
const screens = ["01-home", "02-clients", "03-projects", "04-follow-ups"];
const plans = [["Solo", 12, "One workspace"], ["Team", 36, "Five team seats"]] as const;

export function ServicePreview({kind}: {kind: OfferKey}) {
  const [i, select] = useState(0);
  const [step, move] = useState(0);
  const [split, slide] = useState(100);
  const mobile = projects.find(p => p.slug === "portlix")!;
  const site = sites[i];
  const flow = demos[0];
  function choices(labels: readonly string[]) {
    return <div className={s.choices}>{labels.map((label, index) =>
      <button key={label} aria-pressed={i === index} onClick={() => {select(index); move(0);}}>{label}</button>
    )}</div>;
  }
  function next(label: string, last: number) {
    return <button className={s.advance} onClick={() => move(step === last ? 0 : step + 1)}>
      {step === last ? <>Try again <RotateCcw size={16}/></> : <>{label} <ArrowRight size={17}/></>}
    </button>;
  }
  return <section className={s.stage} aria-label="Interactive service preview">
    {kind === "business-websites" && <>
      <small>Explore a sample website</small>
      {choices(sites.map(item => item[0]))}
      <div className={s.cover} aria-live="polite">
        <Image src={"/media/" + site[1] + ".webp"} fill alt="" unoptimized />
        <strong>{site[2]}</strong><p>{site[step ? 5 : 3]}</p>
        {next(site[4], 1)}
      </div>
    </>}
    {kind === "mobile-apps" && <>
      <small>Portlix / App tour</small>
      <div className={s.handset}>
        <Image src={"/media/" + screens[step] + ".webp"} width={680} height={1470} alt={mobile.steps[step][0]} unoptimized />
        <div aria-live="polite">
          <strong>{mobile.steps[step][0]}</strong>
          <p>{mobile.steps[step][1]}</p>
          {next("Next screen", 3)}
        </div>
      </div>
    </>}
    {kind === "web-applications" && <>
      <small>Cashflow / Sample cashbook</small>
      <div className={s.ledger} aria-live="polite">
        <span>Available balance</span>
        <strong>${[420,505,473][step]}.00</strong>
        {["Opening balance", "Counter sale", "Supplies"].map((label,index) =>
          <div key={label} data-active={index <= step}>{label}<b>{index <= step ? ["$420", "+$85", "−$32"][index] : "Pending"}</b></div>)}
      </div>
      {next(["Record $85 sale", "Pay $32 for supplies"][step], 2)}
      <Link href="/work/cashflow#preview">Explore the full dashboard <ArrowUpRight size={16}/></Link>
    </>}
    {kind === "ai-automation" && <>
      <small>Inbox simulation / Sample enquiries</small>
      {choices(flow.options)}
      <div className={s.flow} aria-live="polite">
        {flow.steps.map((label,index) => <div key={label} aria-current={step === index ? "step" : undefined}>
          <b>{step > index ? <Check size={15}/> : index + 1}</b>
          <div>{label}{step === index && <p>{flow.paths[i][step]}</p>}</div>
        </div>)}
      </div>
      {next(flow.steps[step+1], 3)}
    </>}
    {kind === "saas-products" && <>
      <small>Sample subscription / No payments</small>
      <strong>{["Choose a workspace", "Review your plan", "Your workspace is ready"][step]}</strong>
      {step === 0 && choices(plans.map(plan => plan[0]))}
      <div className={s.ledger} aria-live="polite">
        <span>{plans[i][0]} · {plans[i][2]}</span>
        <strong>${plans[i][1]} / month</strong>
        <p>{step === 2 ? "Your first project board is ready. Add a task or invite a collaborator." : "14 days free. Cancel during the trial to avoid a charge."}</p>
      </div>
      {next(step ? "Start sample trial" : "Review plan", 2)}
    </>}
    {kind === "ongoing-improvements" && <>
      <small>Before and after / Sample checkout</small>
      <div className={s.compare} style={{"--cut": split + "%"} as React.CSSProperties}>
        {[false,true].map(after => <div key={String(after)}>
          <b>{after ? "After" : "Before"}</b>
          <strong>{after ? "Guest checkout" : "Create an account"}</strong>
          {(after ? ["Receipt email", "Delivery address"] : ["Username","Password","Confirm password","Email"]).map(item=><span key={item}>{item}</span>)}
          <b>{after ? "Review order · $48" : "Continue"}</b>
        </div>)}
      </div>
      <input type="range" min="0" max="100" value={split} aria-label="Reveal simplified checkout" aria-valuetext={split + "% of the redesign visible"} onChange={e=>slide(Number(e.target.value))}/>
      <div className={s.choices}>
        <button aria-pressed={split === 0} onClick={() => slide(0)}>Before</button>
        <button aria-pressed={split === 100} onClick={() => slide(100)}>After</button>
      </div>
      <p>Drag to compare. Guests can review the total and check out without creating a password.</p>
    </>}
  </section>;
}
