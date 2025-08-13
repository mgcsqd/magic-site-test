"use client";

import React from "react";
import Button from "@/components/01_Atoms/Button/Button";
import styles from "./Form.module.css";

export default function FormSection() {
  function onSubmit(e) {
    e.preventDefault();
    // TODO: wire up to your backend/endpoint
  }

  return (
    <section className={styles.section} aria-labelledby="form-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left: Form card */}
          <div className={styles.card}>
            <h2 id="form-title" className={styles.title}>
              Free analysis of your business
            </h2>
            <form className={styles.form} onSubmit={onSubmit}>
              <label className={styles.srOnly} htmlFor="name">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className={styles.input}
                required
              />

              <label className={styles.srOnly} htmlFor="telegram">
                Telegram
              </label>
              <input
                id="telegram"
                name="telegram"
                type="text"
                placeholder="Telegram"
                className={styles.input}
              />

              <label className={styles.srOnly} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                className={styles.input}
                required
              />

              <div className={styles.actions}>
                <Button
                  variant="accent"
                  type="submit"
                  className={styles.submitButton}
                >
                  Send
                </Button>
              </div>
            </form>
          </div>

          {/* Right: Info card */}
          <div className={`${styles.card} ${styles.offerDescription}`}>
            <p className={styles.infoText}>
              For your convenience, we offer a free analysis of your business.
              This way, you can assess our competencies and proposed solutions.
            </p>
            <div className={styles.chips} aria-label="topics">
              <span className={styles.chip}>Analytics</span>
              <span className={styles.chip}>Audit</span>
              <span className={styles.chip}>Prototype</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
