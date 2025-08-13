import { getAllCases } from "@/lib/cases";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata = {
  title: "Cases | Our Work",
  description: "Explore our portfolio of successful projects and client work.",
};

export default function CasesPage() {
  const allCases = getAllCases();

  return (
    <div className={styles.casesPage}>
      <div className={styles.header}>
        <h1 className={styles.title}>Our Cases</h1>
        <p className={styles.subtitle}>
          Discover the projects that showcase our expertise and dedication to
          excellence.
        </p>
      </div>

      <div className={styles.casesGrid}>
        {allCases.map((caseItem) => (
          <Link
            key={caseItem.slug}
            href={`/cases/${caseItem.slug}`}
            className={styles.caseCard}
          >
            {caseItem.image && (
              <div className={styles.caseImage}>
                <Image
                  src={caseItem.image}
                  alt={caseItem.title}
                  width={400}
                  height={250}
                  className={styles.image}
                />
              </div>
            )}

            <div className={styles.caseContent}>
              <div className={styles.caseHeader}>
                <span className={styles.category}>{caseItem.category}</span>
                <span className={styles.date}>
                  {new Date(caseItem.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                  })}
                </span>
              </div>

              <h2 className={styles.caseTitle}>{caseItem.title}</h2>
              <p className={styles.caseSummary}>{caseItem.summary}</p>

              {caseItem.client && (
                <p className={styles.client}>Client: {caseItem.client}</p>
              )}

              {caseItem.tags && caseItem.tags.length > 0 && (
                <div className={styles.tags}>
                  {caseItem.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                  {caseItem.tags.length > 3 && (
                    <span className={styles.tag}>
                      +{caseItem.tags.length - 3} more
                    </span>
                  )}
                </div>
              )}

              <div className={styles.readMore}>Read Case Study →</div>
            </div>
          </Link>
        ))}
      </div>

      {allCases.length === 0 && (
        <div className={styles.emptyState}>
          <p>No cases available at the moment.</p>
        </div>
      )}
    </div>
  );
}
