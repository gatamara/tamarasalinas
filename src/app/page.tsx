import { AIEra } from "@/components/AIEra";
import { Architecture } from "@/components/Architecture";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Origin } from "@/components/Origin";
import { PreAI } from "@/components/PreAI";
import { StackOrbit } from "@/components/StackOrbit";
import { Starfield } from "@/components/Starfield";
import { CurrentEra } from "@/components/CurrentEra";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main className="mx-auto max-w-6xl overflow-x-clip px-6">
        <Hero />
        <Origin />
        <PreAI />
        <CurrentEra />
        <Architecture />
        <AIEra />
        <StackOrbit />
        <Contact />
      </main>
    </>
  );
}
