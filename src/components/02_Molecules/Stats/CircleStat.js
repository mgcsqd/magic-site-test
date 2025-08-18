import React from "react";
import PropTypes from "prop-types";
import styles from "./CircleStats.module.css";

export default function CircleStat({ number, description, className = "" }) {
  return (
    <div className={`${styles.circle} ${className}`}>
      <div className={styles.noise} aria-hidden="true" />

      <div className={styles.content}>
        <span className={styles.number}>{number}</span>
        <span className={styles.desc}>{description}</span>
      </div>
    </div>
  );
}

CircleStat.propTypes = {
  number: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  className: PropTypes.string,
};
