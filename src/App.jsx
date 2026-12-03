import { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

import './App.css';

function App() {
  const [language, setLanguage] = useState('es');

  return (
    <>
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      <main>
        <Hero language={language} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Experience language={language} />
        <Contact language={language} />
      </main>
    </>
  );
}

export default App;
