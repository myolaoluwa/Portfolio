import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import type { Spotlight } from "@/lib/spotlights";
import s from "./spotlight-demo.module.css";

function Scene({ item, art = item.id, children, label }: {
  item: Spotlight; art?: string; children: ReactNode; label: string;
}) {
  return <div className={s.stage} data-stage={item.id}>
    <div className={s.art}>
      <Image src={"/spotlights/" + art + ".webp"} fill unoptimized loading="eager" alt="" />
      <span>{item.name}</span>
      <strong>{item.line}</strong>
    </div>
    <div className={s.panel}>
      <div className={s.label}>{label}</div>
      {children}
    </div>
  </div>;
}

function Choices({ options, value, pick }: {
  options: readonly string[]; value: number; pick: (n: number) => void;
}) {
  return <div className={s.choices}>{options.map((opt, n) =>
    <button key={opt} aria-pressed={value === n} onClick={() => pick(n)}>
      {opt}{value === n && <Check size={15}/>}
    </button>)}</div>;
}

function Action({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button className={s.action} onClick={onClick}>{children}<ArrowRight size={18}/></button>;
}

type Props = { item: Spotlight };

function Shop({ item }: Props) {
  const [qty, set] = useState([1, 0]);
  const [review, show] = useState(false);
  const products = ["Family pack · 2 kg", "Drumsticks · 1 kg"];
  const total = qty[0] * 14500 + qty[1] * 7800;
  const money = (n: number) => "₦" + n.toLocaleString("en-US");
  return <Scene item={item} art={review ? "kitchen" : qty[1] ? "cuts" : "shop"} label={review ? "Basket / Review" : "Frozen poultry / In stock"}>
    <strong>{review ? "Your basket" : "Choose your packs"}</strong>
    {products.map((title, i) => {
      const price = i ? 7800 : 14500;
      const left = (i ? 9 : 5) - qty[i];
      const change = (n: number) => set(qty.map((q, j) => j === i ? q + n : q));
      if (review && !qty[i]) return null;
      return <div key={title} className={s.row}>
        <div>{title}<small>{review ? qty[i] + " × " + money(price) : money(price) + " · " + left + " left"}</small></div>
        {review ? <b>{money(price * qty[i])}</b> : <div className={s.counter}>
          <button aria-label={"Remove " + title} disabled={!qty[i]} onClick={() => change(-1)}><Minus size={16}/></button>
          {qty[i]}<button aria-label={"Add " + title} disabled={!left} onClick={() => change(1)}><Plus size={16}/></button>
        </div>}
      </div>;
    })}
    <div className={s.row} aria-live="polite"><span>{qty[0]*2 + qty[1]} kg total</span><b>{money(total)}</b></div>
    {total > 0 ? <Action onClick={() => show(!review)}>{review ? "Edit basket" : "Review basket"}</Action> : <p>Add a pack to begin.</p>}
  </Scene>;
}

function Research({ item }: Props) {
  const [claim, choose] = useState(0);
  const [step, go] = useState(0);
  return <Scene item={item} label={["Claim review","Source comparison","Finding"][step]}>
    <strong>{["Which claim did you receive?", "Check the seat count", claim ? "Supported" : "Correction needed"][step]}</strong>
    {!step ? <>
      <p>How many members sit in Nigeria’s House of Representatives?</p>
      <Choices options={["300 members", "360 members"]} value={claim} pick={choose}/>
    </> : <div aria-live="polite">
      <div className={s.row}>Forwarded claim <b>{claim ? 360 : 300}</b></div>
      <div className={s.row}>Official count <b>360</b></div>
      <p>{step === 1 ? "Source · National Assembly of Nigeria, House of Representatives overview." : claim ? "The claim matches the official membership of the lower chamber." : "The message understates the size of the House by 60 seats."}</p>
    </div>}
    <Action onClick={() => go((step + 1) % 3)}>{["Compare with source", "Read finding", "Check another claim"][step]}</Action>
  </Scene>;
}

const quiz = [
  ["Who built the ark?", ["Noah", "Moses", "David"], 0, "Genesis 6:13–22"],
  ["Where was Jesus born?", ["Nazareth", "Bethlehem", "Jericho"], 1, "Matthew 2:1"],
  ["Who faced Goliath?", ["Saul", "Samuel", "David"], 2, "1 Samuel 17:48–50"],
] as const;

function Rush({ item }: Props) {
  const [round, move] = useState(-1);
  const [score, count] = useState(0);
  const [streak, chain] = useState(0);
  const [answer, pick] = useState<number>();
  const [time, tick] = useState(15);
  const [timed, clock] = useState(true);
  const q = quiz[round];
  const playing = timed && !!q && answer === undefined && time > 0;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => tick(t => Math.max(0,t-1)),1000);
    return () => clearInterval(id);
  }, [playing, round]);
  function advance() {
    if (!q) { move(0); count(0); chain(0); }
    else { move(round+1); if (!time) chain(0); }
    tick(15); pick(undefined);
  }
  return <Scene item={item} label={q ? "Round " + (round+1) + " / 3 · " + (timed ? time + "s" : "Study mode") : "Scripture challenge"}>
    <strong>{q ? q[0] : round < 0 ? "Three questions. One streak." : score + " of 3 correct"}</strong>
    {!q ? <>
      <Choices options={["15s per round","Untimed"]} value={timed ? 0 : 1} pick={n => clock(!n)}/>
      <Action onClick={advance}>{round < 0 ? "Start challenge" : "Play again"}</Action>
    </> : answer === undefined && time > 0 ?
      <div className={s.answers}>{q[1].map((a,i) => <button key={a} onClick={() => {
        pick(i); chain(i===q[2] ? streak+1 : 0); if (i===q[2]) count(score+1);
      }}>{a}<ArrowRight size={17}/></button>)}</div> :
      <><p aria-live="polite">{!time ? "Time’s up" : answer===q[2] ? "Correct · " + streak + " in a row" : "Try the next one"}. The answer is {q[1][q[2]]}.</p>
        <b>{q[3]}</b><Action onClick={advance}>{round===2 ? "See score" : "Next question"}</Action></>}
  </Scene>;
}

function Photo({ item }: Props) {
  const [style, choose] = useState(0);
  const [slot, schedule] = useState(0);
  const [done, finish] = useState(false);
  const looks = ["Portrait","Editorial","Studio"];
  const slots = ["Thu · 11 am","Fri · 3 pm"];
  return <Scene item={item} art={["portrait","fashion","studio"][style]} label="Session planner">
    <strong>{done ? "Your session brief" : "Choose your look"}</strong>
    {done ? <><div className={s.row}>{looks[style]}<b>{slots[slot]}</b></div>
      <p>{["A relaxed portrait in soft light.","Rich colours and a styled backdrop.","A full-length look with directional lighting."][style]} Allow {style === 1 ? 90 : 45} minutes for the shoot.</p></> :
      <><Choices options={looks} value={style} pick={choose}/><b>Preferred time</b><Choices options={slots} value={slot} pick={schedule}/></>}
    <Action onClick={() => finish(!done)}>{done ? "Adjust brief" : "Build session brief"}</Action>
  </Scene>;
}

function Leads({ item }: Props) {
  const [lead, choose] = useState(0);
  const [step, go] = useState(0);
  const [due, set] = useState(0);
  const dates = ["Tomorrow","In 3 days"];
  return <Scene item={item} label={["New enquiries","Proposal outline","Follow-up queue"][step]}>
    <strong>{step===0 ? "Pick a brief" : lead ? "Studio booking" : "Shop launch"}</strong>
    {step===0 && <Choices options={["Retail","Photography"]} value={lead} pick={choose}/>}
    {step < 2 ? <p>{step===0 ? lead ? "“I spend every evening replying to requests for available dates.”" : "“We sell through chat and keep missing orders. Can you help?”" :
      lead ? "Connect a calendar, let clients choose a session and automate confirmations." : "Build a product catalogue, connect checkout and give staff one order queue."}</p> :
      <div aria-live="polite"><div className={s.row}>Reminder set<b>{dates[due]}</b></div><p>{lead ? "Ask for working hours and session lengths." : "Request the product list and delivery zones."}</p></div>}
    {step===1 && <><b>Follow up</b><Choices options={dates} value={due} pick={set}/></>}
    <Action onClick={() => go((step+1)%3)}>{["Draft proposal","Queue follow-up","Back to inbox"][step]}</Action>
  </Scene>;
}

function Local({ item }: Props) {
  const [category, select] = useState(0);
  const [chosen, choose] = useState<number>();
  const choices = category ? [["Ike Studio","1.4 km","₦18,000","4 pm"],["Ada Cuts","2.2 km","₦14,000","1 pm"]] :
    [["Tomi Repairs","0.8 km","₦9,000","3 pm"],["Bay Fix","1.9 km","₦7,500","11 am"]];
  const match = chosen === undefined ? undefined : choices[chosen];
  return <Scene item={item} label="Lagos / Yaba">
    <strong>{match ? match[0] : "Available nearby"}</strong>
    {match ? <>
      <div className={s.row}>{match[1]} away<b>{match[2]}</b></div>
      <p>Next opening today at {match[3]}. {chosen ? "The lower price and earlier opening." : "The shortest trip from your location."}</p>
      <Action onClick={() => choose(undefined)}>Compare again</Action>
    </> : <>
      <Choices options={["Phone repair","Haircut"]} value={category} pick={select}/>
      <div className={s.answers}>{choices.map(([name,km,price,slot],i) =>
        <button key={name} onClick={() => choose(i)}><span>{name}<small>{km} · {slot}</small></span>{price} <ArrowRight size={16}/></button>)}</div>
    </>}
  </Scene>;
}

function Books({ item }: Props) {
  const [mode, select] = useState(0);
  const [saved, save] = useState(false);
  return <Scene item={item} art={mode ? "book" : "ocean"} label="Art direction / Book interiors">
    <strong>{saved ? "Direction selected" : "How should it read?"}</strong>
    {!saved && <Choices options={["Illustrated","Editorial"]} value={mode} pick={select}/>}
    <p>{mode ? "Generous margins and a clear type hierarchy give longer chapters a steady rhythm." : "A full-bleed illustration carries the story across the fold and invites young readers to explore."}</p>
    {saved && <b>{mode ? "Editorial · Type first" : "Illustrated · Full spread"}</b>}
    <Action onClick={() => save(!saved)}>{saved ? "Explore another style" : "Select this direction"}</Action>
  </Scene>;
}

function Community({ item }: Props) {
  const [tasks, set] = useState<number[]>([]);
  const total = tasks.reduce((sum,i) => sum + [15,30,45][i],0);
  return <Scene item={item} label="Community / Weekly missions">
    <strong>{total >= 60 ? "Weekly goal reached" : "One hour of service"}</strong>
    <div className={s.answers}>{["Call a neighbour","Pack food parcels","Tutor a student"].map((name,i) =>
      <button key={name} aria-pressed={tasks.includes(i)} onClick={() => set(tasks.includes(i) ? tasks.filter(n => n!==i) : [...tasks,i])}>
        {tasks.includes(i) && <Check size={17}/>}{name}<small>{(i+1)*15} min</small>
      </button>)}</div>
    <progress value={Math.min(total,60)} max={60} aria-label="Weekly service goal"/>
    <b aria-live="polite">{total} minutes contributed</b>
  </Scene>;
}

const experiences = { happylife:Shop, checkam:Research, "bible-rush":Rush, evayoung:Photo, scoutly:Leads, findr:Local, onyx:Books, seekers:Community };
export default function Experience({ item }: Props) {
  const Project = experiences[item.id];
  return <Project item={item}/>;
}
