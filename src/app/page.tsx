import { cacheLife } from "next/cache";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WaveDivider from "@/components/WaveDivider";
import About from "@/components/About";
import Education from "@/components/Education";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Toolbox from "@/components/Toolbox";

import Contact from "@/components/Contact";
import LiveBuild from "@/components/LiveBuild";
import Experience from "@/components/Experience";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  const currentYear = await getCurrentYear();

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <WaveDivider topColor="#1E2B24" bottomColor="#EFE9DD" />
      <About />
      <WaveDivider topColor="#EFE9DD" bottomColor="#D6D9CE" flip />
      <Education />
       <WaveDivider topColor="#D6D9CE" bottomColor="#EFE9DD" />
      <Process />
      <WaveDivider topColor="#EFE9DD" bottomColor="#D6D9CE" />
      <Toolbox />
     
      <WaveDivider topColor="#D6D9CE" bottomColor="#1E2B24" flip />
      <Work />
      
      
      <WaveDivider topColor="#1E2B24" bottomColor="#D6D9CE" flip />
      <Experience />
      <WaveDivider topColor="#D6D9CE" bottomColor="#1E2B24" />
      <Contact year={currentYear} />
    </main>
  );
}