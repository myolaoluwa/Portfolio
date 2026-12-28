import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedInsights } from "@/lib/insights";
import styles from "./service-page.module.css";

export function InsightsLinks({ relatedTo }: { relatedTo?: string }) {
  const articles = getPublishedInsights().filter(article => !relatedTo || article.related.some(link => link.href === relatedTo)).slice(0, 3);
  if (!articles.length) return null;
  return (
    <nav className={styles.related} aria-label="Related guides">
      {articles.map(article => (
        <Link key={article.slug} href={"/insights/" + article.slug}>
          {article.title} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
