"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

const portlix = "https://portlix.site/e/delightech";

export function Enquiry() {
  return (
    <div className="letter">
      <iframe
        title="Send an enquiry to DelighTech via Portlix"
        src={portlix + "/embed"}
        width="100%"
        height="1000"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-forms allow-same-origin"
      />
    </div>
  );
}

export function QuickEnquiry() {
  const [open, toggle] = useState(false);
  const [visited, load] = useState(false);
  return (
    <>
      <button className="pill dark" aria-expanded={open} aria-controls="enquire"
        onClick={() => {load(true); toggle(!open);}}>
        {open ? <>Hide form <ArrowUp /></> : <>Send an enquiry <ArrowDown /></>}
      </button>
      <div id="enquire" hidden={!open}>
        {visited && <Enquiry />}
      </div>
      <noscript><a href="/start">Start a project</a></noscript>
    </>
  );
}
