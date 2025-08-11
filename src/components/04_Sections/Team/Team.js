import React from "react";
import styles from "./TeamSection.module.css";

export default function Team() {
  return (
    <>
      <div className={styles.teamSection}>
        <h1 className={styles.title}>Our Team</h1>
        <h2 className={styles.subtitle}>
          People for whom every project is a collaboration, not just a task
        </h2>
      </div>
    </>
  );
}
