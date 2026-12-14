import About from "./components/About";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Gallery from "./components/Gallery";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Industries from "./components/Industries";
import Solutions from "./components/Solutions";
import WhyChooseUs from "./components/WhyChooseUs";

/** The whole site is one page. Each section is its own component, in page order. */
export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <WhyChooseUs />
        <Industries />
        <Solutions />
        <Gallery />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
