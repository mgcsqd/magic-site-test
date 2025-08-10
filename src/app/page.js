import Image from "next/image";
import styles from "./page.module.css";
import Hero from "@/components/04_Sections/Hero/Hero"; // Import the Hero component
import Button from "@/components/01_Atoms/Button/Button";
import Nav from "@/components/03_Organisms/Nav/Nav"; // Import the Nav component

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Button variant="accent">test</Button>
    </>
  );
}
