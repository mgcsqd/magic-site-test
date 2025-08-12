import React from "react";
import styles from "./StackCard.module.css";

const StackCard = ({ children }) => {
  return (
    <div className={styles.card}>
      <p className={styles.heading}>{children}</p>
    </div>
  );
};

export default StackCard;
