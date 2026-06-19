import React from 'react';
import MinimalBackground from './components/layout/MinimalBackground';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Achievements from './components/sections/Achievements';
import Journey from './components/sections/Journey';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="relative w-full h-full text-navy">
      <MinimalBackground />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
