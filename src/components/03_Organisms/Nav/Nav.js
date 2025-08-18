"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.css";
import Button from "@/components/01_Atoms/Button/Button";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <button
          className={styles.hamburger}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
        </button>

        <div className={styles.left}>
          <Link href="/cases">
            <Button variant="text">Cases</Button>
          </Link>
          <Button variant="text">Services</Button>
          <Button variant="text">Processes</Button>
        </div>
        <div className={styles.right}>
          <Button variant="accent">Contact Us</Button>
        </div>
      </div>
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <button
            className={styles.closeBtn}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
          <Link href="/cases" onClick={() => setMenuOpen(false)}>
            <Button variant="text" className={styles.mobileNavItem}>
              Cases
            </Button>
          </Link>
          <Button variant="text" className={styles.mobileNavItem}>
            Services
          </Button>
          <Button variant="text" className={styles.mobileNavItem}>
            Processes
          </Button>
          <Button variant="accent" className={styles.mobileNavItem}>
            Contact Us
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Nav;
