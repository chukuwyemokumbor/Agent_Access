import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Properties } from "@/components/Properties";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="main">
        <Hero />
        <Properties />
        <Services />
      </main>
      <Footer />
    </>
  );
}
