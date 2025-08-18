import React from "react";
import styles from "./TeamSection.module.css";
import CircleStat from "@/components/02_Molecules/Stats/CircleStat";
import Button from "@/components/01_Atoms/Button/Button";

export default function Team() {
  return (
    <div className={styles.teamSection}>
      <div className={styles.top}>
        <h1 className={styles.title}>Our Team</h1>
        <p className={styles.subtitle}>
          People for whom every project <br />
          is a collaboration, not just a task
        </p>
      </div>

      <div className={styles.statsContainer}>
        <div className={styles.stats}>
          <div className={`${styles.stat} ${styles.first}`}>
            <div className={styles.statInner}>
              <CircleStat number="10+" description="Projects completed" />
            </div>
          </div>

          <div className={`${styles.stat} ${styles.second}`}>
            <div className={styles.statInner}>
              <CircleStat number="12+" description="Various industries" />
            </div>
          </div>

          <div className={`${styles.stat} ${styles.third}`}>
            <div className={styles.statInner}>
              <CircleStat number="15+" description="People in the team" />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.cta}>
        <Button variant="accent" className={styles.ctaButton}>
          Join our team
        </Button>
      </div>
    </div>
  );
}
