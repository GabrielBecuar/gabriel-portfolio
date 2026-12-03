
function About({ language }) {
  const isSpanish = language === 'es';

  return (
    <section className="about section-container" id="about">

      <div className="section-heading">
        <span className="section-subtitle">
          {isSpanish ? 'CONÓCEME' : 'GET TO KNOW ME'}
        </span>

        <h2>
          {isSpanish ? 'Sobre mí' : 'About'}{' '}
          <span className="gradient-text">
            {isSpanish ? '' : 'Me'}
          </span>
        </h2>

        <p>
          {isSpanish
            ? 'Un poco sobre mi trayectoria y pasión por el desarrollo de software.'
            : 'A little about my journey and passion for software development.'}
        </p>
      </div>

      <div className="about-content">

        <div className="about-description">

          <h3>
            {isSpanish
              ? 'Desarrollando soluciones, creando experiencias.'
              : 'Building solutions, creating experiences.'}
          </h3>

          <p>
            {isSpanish
              ? 'Soy desarrollador de software con formación en Ingeniería en Software y experiencia en el desarrollo de aplicaciones web y sistemas empresariales.'
              : 'I am a software developer with a degree in Software Engineering and experience building web applications and enterprise systems.'}
          </p>

          <p>
            {isSpanish
              ? 'Durante mi experiencia profesional en CT Internacional he trabajado en el desarrollo de interfaces, módulos empresariales e integración de servicios mediante APIs REST, utilizando principalmente Angular y tecnologías de JavaScript.'
              : 'During my professional experience at CT Internacional, I have worked on user interfaces, enterprise modules and REST API integrations, mainly using Angular and JavaScript technologies.'}
          </p>

          <p>
            {isSpanish
              ? 'También desarrollo proyectos personales con React y Node.js, donde continúo fortaleciendo mis habilidades en frontend, backend, bases de datos y arquitectura de aplicaciones.'
              : 'I also build personal projects with React and Node.js, continuously strengthening my skills in frontend, backend, databases and application architecture.'}
          </p>

          <p>
            {isSpanish
              ? 'Me interesa seguir creciendo profesionalmente, enfrentar nuevos retos y participar en proyectos donde pueda aportar soluciones y continuar aprendiendo.'
              : 'I am interested in growing professionally, taking on new challenges and contributing to projects where I can deliver solutions and keep learning.'}
          </p>

        </div>

        <div className="about-cards">

          <div className="about-card">
            <span className="about-card-number">01</span>
            <h4>Frontend Development</h4>
            <p>
              {isSpanish
                ? 'Desarrollo de interfaces web con Angular, React, JavaScript, HTML y CSS.'
                : 'Building web interfaces with Angular, React, JavaScript, HTML and CSS.'}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-number">02</span>
            <h4>Backend Development</h4>
            <p>
              {isSpanish
                ? 'Integración de APIs REST, servicios backend y manejo de bases de datos.'
                : 'REST API integration, backend services and database management.'}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-number">03</span>
            <h4>Continuous Learning</h4>
            <p>
              {isSpanish
                ? 'Aprendizaje constante y desarrollo de proyectos para mejorar mis habilidades.'
                : 'Continuous learning and personal projects to improve my skills.'}
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
