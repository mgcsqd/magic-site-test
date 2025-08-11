import React from "react";
import styles from "./StackCard.module.css";

const StackCard = ({ children }) => {
  return (
    <div className={styles.card}>
      <h4 className={styles.heading}>{children}</h4>
    </div>
  );
};

export default StackCard;
