import React from "react";
import styles from "./Nav.module.css";
import Button from "@/components/01_Atoms/Button/Button";

const Nav = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Button variant="text">Projects</Button>
          <Button variant="text">Services</Button>
          <Button variant="text">Processes</Button>
        </div>
        <div className={styles.right}>
          <Button variant="accent">Contact Us</Button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
