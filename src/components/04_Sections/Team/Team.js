import React from "react";
import styles from "./TeamSection.module.css";

export default function Team() {
  return (
    <>
      <div className={styles.teamSection}>
        <h1 className={styles.title}>Our Team</h1>
        <p className={styles.subtitle}>
          People for whom every project <br />
          is a collaboration, not just a task
        </p>
      </div>
    </>
  );
}
