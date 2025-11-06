// src/pages/Home.jsx

import Hero from "../components/Hero";

import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div
      id="home"
      className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
