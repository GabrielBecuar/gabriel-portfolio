
import {
  ArrowDown,
  ArrowUpRight
} from 'lucide-react';

function Hero({ language }) {
  const isSpanish = language === 'es';

  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <div className="availability">
          <span className="availability-dot"></span>
          {isSpanish
            ? 'Disponible para oportunidades'
            : 'Available for opportunities'}
        </div>

        <p className="hero-greeting">
          {isSpanish ? 'Hola, soy' : "Hello, I'm"}
        </p>

        <h1>
          Gabriel <span className="gradient-text">Becuar</span>
        </h1>

        <h2>
          {isSpanish
            ? 'Desarrollador Web | Frontend & Full Stack'
            : 'Web Developer | Frontend & Full Stack'}
        </h2>

        <p className="hero-description">
          {isSpanish
            ? 'Desarrollador de software enfocado en crear aplicaciones web modernas, funcionales y escalables. Experiencia trabajando con Angular, React, Node.js, .NET y APIs REST.'
            : 'Software developer focused on building modern, functional and scalable web applications. Experienced with Angular, React, Node.js, .NET and REST APIs.'}
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="button-primary">
            {isSpanish ? 'Ver mis proyectos' : 'View my projects'}
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="button-secondary">
            {isSpanish ? 'Contactarme' : 'Contact me'}
          </a>
        </div>

        <div className="hero-socials">

          <a
            href="https://github.com/GabrielBecuar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GitHub ↗
          </a>

          <a
            href="https://mx.linkedin.com/in/gabriel-becuar-garcia-b07849220"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

        <div className="profile-placeholder">
          <img
            src="/images/gabriel-pixel.png"
            alt="Gabriel Becuar - Developer Pixel Art"
            className="profile-image"
          />
        </div>

        <div className="floating-card card-react">
          <span>⚛</span> React
        </div>

        <div className="floating-card card-angular">
          <span>△</span> Angular
        </div>

        <div className="floating-card card-node">
          <span>⬡</span> Node.js
        </div>

        <div className="floating-card card-dotnet">
          <span>◆</span> .NET
        </div>

      </div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={17} />
        {isSpanish
          ? 'Desliza para conocer más'
          : 'Scroll to discover more'}
      </a>

    </section>
  );
}

export default Hero;
