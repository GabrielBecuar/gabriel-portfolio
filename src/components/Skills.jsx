
import {
  Code2,
  Server,
  Database,
  Wrench,
  Layers
} from 'lucide-react';

function Skills({ language }) {
  const isSpanish = language === 'es';

  const categories = [
    {
      title: 'Frontend Development',
      description: isSpanish
        ? 'Desarrollo de interfaces y aplicaciones web.'
        : 'User interfaces and web application development.',
      icon: Code2,
      technologies: [
        'React',
        'Angular',
        'JavaScript',
        'TypeScript',
        'HTML5',
        'CSS3',
        'Ionic'
      ]
    },
    {
      title: 'Backend Development',
      description: isSpanish
        ? 'Desarrollo de servicios e integración de sistemas.'
        : 'Backend services and system integration.',
      icon: Server,
      technologies: [
        'Node.js',
        'Express',
        'REST APIs',
        'Microservices'
      ]
    },
    {
      title: isSpanish ? 'Bases de datos' : 'Databases',
      description: isSpanish
        ? 'Gestión y conexión con bases de datos.'
        : 'Database management and integration.',
      icon: Database,
      technologies: [
        'SQL Server',
        'Supabase',
        'SQL'
      ]
    },
    {
      title: isSpanish ? 'Herramientas y plataformas' : 'Tools & Platforms',
      description: isSpanish
        ? 'Herramientas utilizadas durante el desarrollo.'
        : 'Tools used throughout the development process.',
      icon: Wrench,
      technologies: [
        'Git',
        'GitHub',
        'Postman',
        'WordPress',
        'VS Code'
      ]
    }
  ];

  return (
    <section className="skills section-container" id="skills">

      <div className="section-heading">
        <span className="section-subtitle">
          {isSpanish ? 'MIS CONOCIMIENTOS' : 'MY EXPERTISE'}
        </span>

        <h2>
          {isSpanish ? 'Tecnologías y ' : 'Technologies & '}
          <span className="gradient-text">
            {isSpanish ? 'habilidades' : 'Skills'}
          </span>
        </h2>

        <p>
          {isSpanish
            ? 'Herramientas y tecnologías con las que he trabajado en proyectos profesionales y personales.'
            : 'Tools and technologies I have worked with in professional and personal projects.'}
        </p>
      </div>

      <div className="skills-grid">

        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <article className="skill-card" key={category.title}>

              <div className="skill-card-header">

                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                {/* <span className="skill-number">
                  0{index + 1}
                </span> */}

              </div>

              <h3>{category.title}</h3>

              <p className="skill-description">
                {category.description}
              </p>

              <div className="technology-list">

                {category.technologies.map((technology) => (
                  <span className="technology-tag" key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

            </article>
          );
        })}

      </div>

      <div className="skills-footer">
        <Layers size={21} />

        <p>
          {isSpanish
            ? 'Siempre aprendiendo nuevas tecnologías y mejorando mis habilidades.'
            : 'Always learning new technologies and improving my skills.'}
        </p>
      </div>

    </section>
  );
}

export default Skills;
