import React from "react";
import styles from "./Footer.module.css";
import Button from "@/components/01_Atoms/Button/Button";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <Button className={styles.button} variant="muted">
          magic@studio.com
        </Button>
      </div>
    </footer>
  );
}
