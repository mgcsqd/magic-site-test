import React from "react";
import Link from "next/link";
import Button from "@/components/01_Atoms/Button/Button";
import Case from "@/components/03_Organisms/CaseCard/Case";
import styles from "./CaseSection.module.css";

export default function CaseSection({ featuredCases }) {
  if (!featuredCases || featuredCases.length === 0) return null;
  return (
    <section className={styles.featuredCases}>
      <div className={styles.container}>
        <h1 className={styles.sectionTitle}>Featured Work</h1>
        <div className={styles.casesGrid}>
          {featuredCases.map((caseItem) => (
            <Case key={caseItem.slug} {...caseItem} featured={true} />
          ))}
        </div>
        <div className={styles.sectionFooter}>
          <Link href="/cases">
            <Button variant="accent">View All Cases</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
