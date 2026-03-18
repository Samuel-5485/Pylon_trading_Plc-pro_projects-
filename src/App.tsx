import Hero from "./components/Hero";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import Products from "./components/Products";
import DistributionLogistics from "./components/DistributionLogistics";
import NewsSection from "./components/NewsSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Hero />
      <main className="flex-grow">
        <About />
        <WhyChoose />
        <Products />
        <DistributionLogistics />
        <NewsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
