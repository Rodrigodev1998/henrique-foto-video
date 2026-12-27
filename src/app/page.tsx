import { CategoryGrid } from "@/components/CategoryGrid";
import { Intro } from "@/components/Fx";
import { Header } from "@/components/Header";
import { Hero, Marquee } from "@/components/Hero";
import { HeroSlider } from "@/components/HeroSlider";
import { About, Contact, Footer, Services } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <HeroSlider />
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
