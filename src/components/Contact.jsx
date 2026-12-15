import {
  Mail,
  Phone,
  Code2,
  Download,
  Send,
  MapPin,
  ExternalLink
} from 'lucide-react';

function Contact({ language }) {
  const isSpanish = language === 'es';

  return (
    <section className="contact section-container" id="contact">

      <div className="section-heading">
        <span className="section-subtitle">
          {isSpanish ? 'HABLEMOS' : "LET'S TALK"}
        </span>

        <h2>
          {isSpanish ? '¿Trabajamos ' : 'Let’s work '}
          <span className="gradient-text">
            {isSpanish ? 'juntos?' : 'together?'}
          </span>
        </h2>

        <p>
          {isSpanish
            ? 'Estoy abierto a nuevas oportunidades profesionales y proyectos de desarrollo de software.'
            : 'I am open to new professional opportunities and software development projects.'}
        </p>
      </div>

      <div className="contact-content">

        <div className="contact-message">
          <div className="contact-icon-main">
            <Send size={30} />
          </div>

          <h3>
            {isSpanish
              ? 'Construyamos algo increíble.'
              : "Let's build something great."}
          </h3>

          <p>
            {isSpanish
              ? 'Si estás buscando un desarrollador web para tu equipo o tienes una oportunidad profesional, me encantaría conversar contigo.'
              : 'If you are looking for a web developer to join your team or have a professional opportunity, I would love to hear from you.'}
          </p>

          <div className="contact-location">
            <MapPin size={17} />
            Hermosillo, Sonora, México
          </div>

          <a
            href="/cv-gabriel-becuar.pdf"
            download="Gabriel_Becuar_Garcia_CV.pdf"
            className="contact-cv-button"
          >
            <Download size={18} />
            {isSpanish ? 'Descargar currículum' : 'Download Resume'}
          </a>
        </div>

        <div className="contact-details">

          <a
            href="mailto:gabrielbecuar@gmail.com"
            className="contact-card"
          >
            <div className="contact-card-icon">
              <Mail size={22} />
            </div>

            <div>
              <span>{isSpanish ? 'Correo electrónico' : 'Email Address'}</span>
              <h4>gabrielbecuar@gmail.com</h4>
            </div>

            <ExternalLink size={17} />
          </a>

          <a
            href="tel:+526625980758"
            className="contact-card"
          >
            <div className="contact-card-icon">
              <Phone size={22} />
            </div>

            <div>
              <span>{isSpanish ? 'Teléfono' : 'Phone Number'}</span>
              <h4>+52 662 598 0758</h4>
            </div>

            <ExternalLink size={17} />
          </a>

          <a
            href="https://github.com/GabrielBecuar"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <div className="contact-card-icon">
              <Code2 size={22} />
            </div>

            <div>
              <span>{isSpanish ? 'Repositorio de proyectos' : 'My Projects'}</span>
              <h4>github.com/GabrielBecuar</h4>
            </div>

            <ExternalLink size={17} />
          </a>

          <a
            href="https://mx.linkedin.com/in/gabriel-becuar-garcia-b07849220"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-card-icon">
                <span className="linkedin-icon">in</span>
            </div>

            <div>
              <span>{isSpanish ? 'Perfil profesional' : 'Professional Profile'}</span>
              <h4>LinkedIn</h4>
            </div>

            <ExternalLink size={17} />
          </a>

        </div>

      </div>

      <div className="contact-bottom">
        <span>
          {isSpanish
            ? 'Disponible para nuevas oportunidades profesionales.'
            : 'Open to new professional opportunities.'}
        </span>

        {/* <span className="contact-availability">
          <span className="availability-dot"></span>
          {isSpanish ? 'Abierto a oportunidades' : 'Open to opportunities'}
        </span> */}
      </div>

    </section>
  );
}

export default Contact;
