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
          <svg
            width="var(--space-300)"
            height="var(--space-300)"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.hamburgerIcon}
          >
            <path
              d="M2.875 5.275V6.125H21.125V5.275V4.725V3.875H2.875V4.725V5.275Z"
              fill="#ffffffff"
            />
            <path
              d="M2.875 20.125C2.875 19.7417 2.875 19.4583 2.875 19.275C2.875 19.0917 2.875 18.9083 2.875 18.725C2.875 18.525 2.875 18.2417 2.875 17.875H21.125C21.125 18.2417 21.125 18.525 21.125 18.725C21.125 18.9083 21.125 19.0917 21.125 19.275C21.125 19.4583 21.125 19.7417 21.125 20.125H2.875Z"
              fill="#ffffffff"
            />
            <path
              d="M2.875 12.275V13.125H21.125V12.275V11.725V10.875H2.875V11.725V12.275Z"
              fill="#ffffffff"
            />
          </svg>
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
