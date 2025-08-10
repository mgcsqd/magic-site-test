import Image from "next/image";
import styles from "./page.module.css";
import Hero from "@/components/04_Sections/Hero/Hero"; // Import the Hero component
import Button from "@/components/01_Atoms/Button/Button";

export default function Home() {
  return (
    <>
      <Hero />
      <Button variant="accent">test</Button>
    </>
  );
}
