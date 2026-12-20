import { CategoryGrid } from "@/components/CategoryGrid";
import { Intro } from "@/components/Fx";
import { Header } from "@/components/Header";
import { Hero, Marquee } from "@/components/Hero";
import { About, Contact, Footer, Services } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CategoryGrid />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
