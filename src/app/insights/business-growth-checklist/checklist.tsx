"use client";
import { useState } from "react";
import styles from "./growth.module.css";

const checks = [
  ["Clear offer", "A new visitor knows what you sell, who it helps and what to do next.", "Clarify your main offer and next step above the fold."],
  ["Mobile enquiry", "You can find and complete your enquiry form easily on a phone.", "Test your enquiry journey on a phone and remove one friction point."],
  ["Trust and proof", "Show a real project, product, review or credential without unsupported claims.", "Add one permission-cleared example of genuine work."],
  ["Useful service pages", "Explain outcomes, deliverables and the next step; keep links and details current.", "Update the page for your most important service."],
  ["Search and measurement", "Use clear titles and know where genuine enquiries originate.", "Check page titles and ask new enquiries how they found you."],
  ["Repeatable workflow", "Identify a frequent task such as booking, follow-ups, reports or invoice entry.", "Choose one frequent, low-risk workflow to document."],
  ["Reliable source data", "Know where data lives and who can update it; protect private data.", "Map the source of truth and permissions before automating."],
  ["Clear decision rules", "Define triggers, actions and exceptions with human review for high-impact decisions.", "Write the workflow rules, exceptions and human approval step."],
  ["Test and fallback", "Test normal and incomplete inputs; keep a manual option for failures.", "Test a typical case and an incomplete case before launch."],
  ["Measure the outcome", "Compare time, errors or response speed before and after a pilot.", "Record a baseline and define one measurable pilot outcome."],
] as const;
type Answer = "yes" | "no";
const groups = [
  ["Website readiness", "Make it easier for the right people to contact you."],
  ["Workflow readiness", "Spend less time repeating the same tasks."],
] as const;

export function Checklist() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const done = Object.keys(answers).length;
  const yes = Object.values(answers).filter(answer => answer === "yes").length;
  const firstGap = checks.findIndex((_, i) => answers[i] === "no");
  const tip = done < checks.length ? "Select your answers below. When you’re done, choose one gap to tackle first." : firstGap === -1 ? "All ten marked ready. Revisit periodically and verify with real enquiries, workflow measurements and user tests." : "Suggested starting point: " + checks[firstGap][2] + " Pick the one gap that most affects your business.";
  return <section className={styles.audit} id="audit" aria-labelledby="audit-title">
    <div className={styles.sectionIntro}><div><span className={styles.eyebrow}>THE SELF-AUDIT</span><h2 id="audit-title">What should you<br />work on <em>first?</em></h2></div><p>For each statement, choose Yes or Not yet. Honest answers matter more than a perfect score. Nothing is submitted to DelighTech.</p></div>
    <noscript><p>JavaScript is off. You can still read all ten questions or download the free PDF to mark your answers.</p></noscript>
    <div className={styles.score} aria-label="Your progress">
      <div className={styles.scoreLabel}><span role="status">{done} of {checks.length} answered</span><span>{yes} ready</span></div>
      <progress className={styles.progress} aria-label="Questions answered" value={done} max={checks.length} />
      <p aria-live="polite">{tip}</p>
    </div>
    <div className={styles.questions}>
      {groups.map(([name, subtitle], group) => <section className={styles.group} key={name} aria-labelledby={`group-${group}`}>
        <div className={styles.groupHead}><span aria-hidden="true">0{group+1}</span><div><h3 id={`group-${group}`}>{name}</h3><p>{subtitle}</p></div><b className={styles.tag}>5 steps</b></div>
        {checks.slice(group * 5, group * 5 + 5).map(([label, detail], offset) => {
          const i = group * 5 + offset;
          return <fieldset className={styles.question} key={label} aria-describedby={`detail-${i}`}>
            <legend>{String(i+1).padStart(2, "0")} / {label}</legend>
            <div className={styles.questionInner}><p id={`detail-${i}`}>{detail}</p><div className={styles.options}>{([["yes", "Yes"], ["no", "Not yet"]] as const).map(([value, caption]) => <label key={value}><input type="radio" value={value} name={`check-${i}`} aria-label={`${label}: ${caption}`} checked={answers[i] === value} onChange={() => setAnswers(previous => ({ ...previous, [i]: value }))} /><span>{caption}</span></label>)}</div></div>
          </fieldset>;
        })}
      </section>)}
    </div>
    <div className={styles.auditFooter}><div><strong>It’s a guide, not a grade.</strong><p>This is a self-assessment, not a measured performance or security audit.</p></div><button type="button" onClick={() => setAnswers({})}>Reset answers ↺</button></div>
  </section>;
}
