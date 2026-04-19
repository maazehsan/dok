import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SpecialtyLatte from './components/SpecialtyLatte';
import Gallery from './components/Gallery';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <SpecialtyLatte />
      <Gallery />
      <Instagram />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
