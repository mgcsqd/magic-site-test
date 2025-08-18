import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <span className={styles.copyright}>
          &copy; {new Date().getFullYear()} Magic Studio. All rights reserved.
        </span>
        <span className={styles.madeby}></span>
      </div>
    </footer>
  );
}
