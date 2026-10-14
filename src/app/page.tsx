import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="main">
        <Hero />
      </main>
      <Footer />
    </>
  );
}
