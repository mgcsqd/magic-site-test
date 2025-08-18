import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import Hero from "@/components/04_Sections/Hero/Hero"; // Import the Hero component
import Button from "@/components/01_Atoms/Button/Button";
import Nav from "@/components/03_Organisms/Nav/Nav"; // Import the Nav component
import StackSection from "@/components/04_Sections/Stacks/StackSection";
import Team from "@/components/04_Sections/Team/Team";
import ShaderSketch from "@/components/01_Atoms/Sketch/Sketch";
import CaseSection from "@/components/04_Sections/Case/CaseSection";
import FormSection from "@/components/04_Sections/Form/Form"; // Import the new Form section
import { getFeaturedCases } from "@/lib/cases";

export default function Home() {
  const featuredCases = getFeaturedCases().slice(0, 3); // Get first 3 featured cases

  return (
    <>
      <Nav />
      <ShaderSketch />
      <Hero />
      <StackSection />

      <Team />

      <CaseSection featuredCases={featuredCases} />
      <FormSection />
    </>
  );
}
