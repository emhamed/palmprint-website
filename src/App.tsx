import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Impact from './components/Impact';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero onSectionClick={setActiveSection} />
      <About />
      <Impact />
      <Team />
      <Contact />
    </div>
  );
}

export default App;
