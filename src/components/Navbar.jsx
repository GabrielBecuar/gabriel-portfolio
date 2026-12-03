
import { Code2, Menu, X, Languages } from 'lucide-react';
import { useState } from 'react';

function Navbar({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: 'about', es: 'Sobre mí', en: 'About me' },
    { id: 'skills', es: 'Tecnologías', en: 'Skills' },
    { id: 'projects', es: 'Proyectos', en: 'Projects' },
    { id: 'experience', es: 'Experiencia', en: 'Experience' },
    { id: 'contact', es: 'Contacto', en: 'Contact' }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        <Code2 size={27} />
        <span>Gabriel<span className="purple-text">Becuar</span></span>
      </a>

      <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setMenuOpen(false)}
          >
            {language === 'es' ? link.es : link.en}
          </a>
        ))}
      </nav>

      <div className="navbar-actions">
        <button className="language-button" onClick={toggleLanguage}>
          <Languages size={17} />
          {language.toUpperCase()}
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
