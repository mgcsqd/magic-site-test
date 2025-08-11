import React from "react";
import styles from "./StackSection.module.css";
import StackCard from "@/components/03_Organisms/StackCard/StackCard";

const stackTexts = [
  "Artificial Intelligence and Big Data",
  "Telegram Bots and Mini Apps",
  "3D Graphics and Motion in Interfaces",
  "Mobile Development: iOS and Android",
];

export default function StackSection() {
  return (
    <section className={styles.stackSection}>
      <div className={styles.scroller}>
        {/* Repeat cards for infinite effect */}
        {[...stackTexts, ...stackTexts].map((text, idx) => (
          <StackCard key={idx}>{text}</StackCard>
        ))}
      </div>
    </section>
  );
}
