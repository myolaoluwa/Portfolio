"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, RotateCcw, Check } from "lucide-react";

export const demos = [
  {
    name: "AI automation demo",
    type: "AI automation",
    title: "Where does a new lead go?",
    intro:
      "Choose a sample enquiry and follow it from the inbox to a team member’s desk.",
    options: ["A quote for 80 guests", "Move my reservation"],
    steps: [
      "Read the enquiry",
      "Route to the right team",
      "Draft a reply",
      "Queue for review",
    ],
    paths: [
      [
        "“Can you cater our wedding next June? We expect 80 guests.”",
        "Catering → New opportunity · 80 guests · June",
        "“We’d love to help. Which date and venue should we check?”",
        "Sales reviews the draft and gets a follow-up reminder. No more leads buried in a shared inbox.",
      ],
      [
        "“Can we move Friday’s booking to Saturday evening?”",
        "Reservations → Change request · Saturday evening",
        "“What name is the reservation under, and what time would suit you?”",
        "The host checks availability before replying. The original table stays booked until a new time is confirmed.",
      ],
    ],
  },
  {
    name: "Booking app",
    type: "Web application",
    title: "One table, two perspectives.",
    intro:
      "Pick a time for dinner. Follow the same reservation on both sides of the counter.",
    options: ["18:30", "20:00"],
    steps: ["Guest selects", "Host receives", "Host confirms", "Guest sees"],
    paths: ["18:30", "20:00"].map((t) => [
      "Table for two · Friday at " + t + " · Terrace",
      "New request at " + t + ". One terrace table fits two guests.",
      "Table 04 reserved at " + t + ". This slot leaves the availability list.",
      "You’re booked for Friday at " +
        t +
        ". The host and guest now have the same plan.",
    ]),
  },
  {
    name: "UGC storyboard",
    type: "UGC video",
    title: "What should the first three seconds say?",
    intro:
      "Pick a product and step through a short video script, from the opening question to the final frame.",
    options: ["Cashflow", "Portlix"],
    steps: [
      "00–03s · Hook",
      "03–08s · Problem",
      "08–16s · Demo",
      "16–20s · Invitation",
    ],
    paths: [
      [
        "“Busy day. But how much did the shop actually make?”",
        "Show a counter covered in receipts. A supplier calls about a payment.",
        "Record a sale and an expense in Cashflow. Cut to the updated balance.",
        "“Open your shop book and see where the money went.”",
      ],
      [
        "“What did I promise this client last week?”",
        "Cut between an old email, a calendar and a long message thread.",
        "Search for the client in Portlix. Open their last project and find the reminder.",
        "“Pick up where you left off. Try Portlix.”",
      ],
    ],
  },
];
export function Labs() {
  const [demo, change] = useState(0),
    [choice, pick] = useState(0),
    [step, move] = useState(0);
  useEffect(() => {
    const q = new URL(location.href).searchParams.get("demo");
    const timer = setTimeout(
      () => change(q === "ugc-video" ? 2 : q === "business-websites" ? 1 : 0),
      0,
    );
    return () => clearTimeout(timer);
  }, []);
  const d = demos[demo];
  return (
    <section id="labs" className="lab block">
      <div className="wrap">
        <div className="eyebrow">Interactive concepts / Sample data</div>
        <h2>
          DelighTech <em>Labs</em>
        </h2>
        <div className="filters">
          {demos.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={demo === i}
              onClick={() => {
                change(i);
                pick(0);
                move(0);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="split">
          <div>
            <h3>{d.title}</h3>
            <p>{d.intro}</p>
            <div className="filters">
              {d.options.map((opt, i) => (
                <button
                  key={opt}
                  aria-pressed={choice === i}
                  onClick={() => {
                    pick(i);
                    move(0);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            <Link
              className="textlink"
              href={"/start?type=" + encodeURIComponent(d.type)}
            >
              Plan a similar project <ArrowUpRight />
            </Link>
          </div>
          <div className="sim">
            <ol>
              {d.steps.map((s, i) => (
                <li
                  key={s}
                  aria-current={i === step ? "step" : undefined}
                  data-done={i <= step}
                >
                  {i < step ? <Check size={15} /> : i + 1}
                </li>
              ))}
            </ol>
            <div aria-live="polite" key={demo + "-" + choice}>
              <div className="eyebrow">{d.steps[step]}</div>
              <p key={step}>{d.paths[choice][step]}</p>
            </div>
            <button className="pill dark" onClick={() => move((step + 1) % 4)}>
              {step === 3 ? (
                <>
                  Try again <RotateCcw />
                </>
              ) : (
                <>
                  {d.steps[step + 1]} <ArrowRight />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
