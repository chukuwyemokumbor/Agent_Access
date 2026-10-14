import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Properties } from "@/components/Properties";
import { Services } from "@/components/Services";
import { Areas } from "@/components/Areas";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="main">
        <Hero />
        <Properties />
        <Services />
        <Areas />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
