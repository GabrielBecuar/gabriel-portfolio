
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Globe,
  MapPin,
  CalendarDays
} from 'lucide-react';

function Experience({ language }) {
  const isSpanish = language === 'es';

  const experiences = [
    {
      id: 1,
      icon: BriefcaseBusiness,
      title: 'Desarrollador Web',
      company: 'CT Internacional / CT Integral',
      location: isSpanish ? 'Experiencia profesional' : 'Professional Experience',
      description: isSpanish
        ? 'Participación en el desarrollo, mantenimiento y mejora de sistemas empresariales y módulos internos.'
        : 'Contributed to the development, maintenance and improvement of enterprise systems and internal modules.',
      activities: isSpanish
        ? [
            'Desarrollo de interfaces y módulos utilizando Angular.',
            'Consumo e integración de APIs REST y servicios backend.',
            'Participación en el desarrollo de funcionalidades para módulos empresariales.',
            'Trabajo con JavaScript, TypeScript y bases de datos SQL Server.'
          ]
        : [
            'Development of interfaces and modules using Angular.',
            'Consumption and integration of REST APIs and backend services.',
            'Development of features for enterprise modules.',
            'Work with JavaScript, TypeScript and SQL Server databases.'
          ],
      technologies: ['Angular', 'JavaScript', 'TypeScript', 'Node.js', 'SQL Server']
    },
    {
      id: 2,
      icon: Globe,
      title: isSpanish ? 'Desarrollador Web WordPress' : 'WordPress Web Developer',
      company: isSpanish ? 'Desarrollo independiente' : 'Independent Development',
      location: isSpanish ? 'Proyectos para clientes' : 'Client Projects',
      description: isSpanish
        ? 'Desarrollo de sitios web para clientes utilizando WordPress, desde la construcción de páginas hasta su personalización visual.'
        : 'Development of client websites using WordPress, from page building to visual customization.',
      activities: isSpanish
        ? [
            'Creación y configuración de sitios web.',
            'Personalización de diseños y estructura de páginas.',
            'Adaptación de sitios a las necesidades de cada cliente.'
          ]
        : [
            'Website creation and configuration.',
            'Customization of designs and page structures.',
            'Adapting websites to each clients needs.'
          ],
      technologies: ['WordPress', 'HTML', 'CSS']
    }
  ];

  return (
    <section className="experience section-container" id="experience">

      <div className="section-heading">
        <span className="section-subtitle">
          {isSpanish ? 'MI TRAYECTORIA' : 'MY JOURNEY'}
        </span>

        <h2>
          {isSpanish ? 'Experiencia y ' : 'Experience & '}
          <span className="gradient-text">
            {isSpanish ? 'educación' : 'Education'}
          </span>
        </h2>

        <p>
          {isSpanish
            ? 'Mi trayectoria profesional y formación académica en el área de desarrollo de software.'
            : 'My professional journey and academic background in software development.'}
        </p>
      </div>

      <div className="experience-layout">

        <div className="experience-column">

          <div className="experience-title">
            <BriefcaseBusiness size={21} />
            <h3>{isSpanish ? 'Experiencia profesional' : 'Professional Experience'}</h3>
          </div>

          <div className="experience-timeline">

            {experiences.map((item) => {
              const Icon = item.icon;

              return (
                <article className="timeline-item" key={item.id}>

                  <div className="timeline-marker">
                    <Icon size={19} />
                  </div>

                  <div className="timeline-card">

                    <span className="timeline-category">
                      {item.location}
                    </span>

                    <h4>{item.title}</h4>

                    <h5>{item.company}</h5>

                    <p className="timeline-description">
                      {item.description}
                    </p>

                    <ul className="timeline-activities">
                      {item.activities.map((activity, index) => (
                        <li key={index}>{activity}</li>
                      ))}
                    </ul>

                    <div className="timeline-technologies">
                      {item.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

        <div className="education-column">

          <div className="experience-title">
            <GraduationCap size={22} />
            <h3>{isSpanish ? 'Formación académica' : 'Education'}</h3>
          </div>

          <article className="education-card">

            <div className="education-icon">
              <GraduationCap size={30} />
            </div>

            <span className="education-label">
              {isSpanish ? 'EDUCACIÓN SUPERIOR' : 'HIGHER EDUCATION'}
            </span>

            <h4>
              {isSpanish
                ? 'Ingeniería en Software'
                : 'Software Engineering'}
            </h4>

            <h5>Universidad Estatal de Sonora</h5>

            <div className="education-details">
              <span>
                <MapPin size={15} />
                Sonora, México
              </span>
            </div>

            <p>
              {isSpanish
                ? 'Formación enfocada en el desarrollo de software, programación, análisis y diseño de soluciones tecnológicas.'
                : 'Academic background focused on software development, programming, analysis and the design of technological solutions.'}
            </p>

          </article>

          <div className="education-note">
            <Code2 size={20} />

            <p>
              {isSpanish
                ? 'Mi formación académica y experiencia práctica me permiten combinar fundamentos de ingeniería con desarrollo de aplicaciones reales.'
                : 'My academic background and practical experience allow me to combine engineering fundamentals with real-world application development.'}
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;
