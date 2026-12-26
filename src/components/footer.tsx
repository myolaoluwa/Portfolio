import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <div id="pip-contact" />
        <div className="row">
          <h2>
            What’s your next <em>idea?</em>
          </h2>
          <Link href="/start" className="pill">
            Start a project <ArrowUpRight />
          </Link>
        </div>
        <div className="row fine">
          <a href="mailto:hello@delightech.net">hello@delightech.net</a>
          <Link href="/work">Work</Link>
          <Link href="/about">Studio</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/privacy">Privacy</Link>
          <span>© 2026 DelighTech</span>
        </div>
      </div>
    </footer>
  );
}
