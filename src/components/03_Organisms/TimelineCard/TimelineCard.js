import React from "react";
import styles from "./TimelineCard.module.css";

/**
 * @param {Object} props
 * @param {string} props.tag - Tag text (top left)
 * @param {string} props.time - Time text (top right)
 * @param {string} props.description - Description text (bottom)
 */
export default function TimelineCard({ tag, time, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.tag}>{tag}</span>
        <span className={styles.time}>{time}</span>
      </div>
      <div className={styles.spacer} />
      <div className={styles.description}>{description}</div>
    </div>
  );
}
