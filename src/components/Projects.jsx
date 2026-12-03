
import {
  ExternalLink,
  FolderCode,
  BriefcaseBusiness,
  Stethoscope,
  Globe,
  Code2
} from 'lucide-react';

function Projects({ language }) {
  const isSpanish = language === 'es';

  const projects = [
    {
      id: 1,
      title: 'Clínica Integral',
      category: isSpanish ? 'Proyecto personal' : 'Personal Project',
      description: isSpanish
        ? 'Sistema web de gestión médica para administrar pacientes, usuarios, citas y permisos según el rol de cada usuario.'
        : 'Medical management web application for handling patients, users, appointments and role-based permissions.',
      technologies: ['React', 'Supabase', 'JavaScript', 'CSS'],
      icon: Stethoscope,
      status: isSpanish ? 'En desarrollo' : 'In Development',
      type: 'personal',
      github: 'https://github.com/GabrielBecuar',
      demo: null
    },
    {
      id: 2,
      title: 'CT Internacional / CT Integral',
      category: isSpanish ? 'Experiencia profesional' : 'Professional Experience',
      description: isSpanish
        ? 'Participación en el desarrollo y mantenimiento de módulos empresariales, interfaces con Angular e integración de servicios mediante APIs REST.'
        : 'Contributed to the development and maintenance of enterprise modules, Angular interfaces and REST API integrations.',
      technologies: ['Angular', 'JavaScript', 'TypeScript', 'Node.js', 'REST APIs'],
      icon: BriefcaseBusiness,
      status: isSpanish ? 'Experiencia laboral' : 'Work Experience',
      type: 'professional',
      github: null,
      demo: null
    },
    {
      id: 3,
      title: isSpanish ? 'Proyectos personales' : 'Personal Projects',
      category: isSpanish ? 'Desarrollo personal' : 'Personal Development',
      description: isSpanish
        ? 'Aplicaciones y ejercicios de programación enfocados en fortalecer mis conocimientos de desarrollo web y buenas prácticas.'
        : 'Applications and programming exercises focused on strengthening my web development skills and best practices.',
      technologies: ['React', 'JavaScript', 'HTML5', 'CSS3'],
      icon: Code2,
      status: isSpanish ? 'En actualización' : 'Being Updated',
      type: 'personal',
      github: 'https://github.com/GabrielBecuar',
      demo: null
    },
    {
      id: 4,
      title: 'WordPress',
      category: isSpanish ? 'Desarrollo web' : 'Web Development',
      description: isSpanish
        ? 'Desarrollo de sitios web para clientes utilizando WordPress, personalización visual y construcción de páginas adaptadas a sus necesidades.'
        : 'Website development for clients using WordPress, visual customization and page building tailored to their needs.',
      technologies: ['WordPress', 'HTML', 'CSS'],
      icon: Globe,
      status: isSpanish ? 'Proyectos realizados' : 'Completed Projects',
      type: 'personal',
      github: null,
      demo: null
    }
  ];

  return (
    <section className="projects section-container" id="projects">

      <div className="section-heading">
        <span className="section-subtitle">
          {isSpanish ? 'MI TRABAJO' : 'MY WORK'}
        </span>

        <h2>
          {isSpanish ? 'Proyectos ' : 'Featured '}
          <span className="gradient-text">
            {isSpanish ? 'destacados' : 'Projects'}
          </span>
        </h2>

        <p>
          {isSpanish
            ? 'Una selección de proyectos personales y experiencia profesional en desarrollo de software.'
            : 'A selection of personal projects and professional software development experience.'}
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article className="project-card" key={project.id}>

              <div className={`project-preview project-preview-${project.id}`}>
                <div className="project-preview-top">
                  <span className="project-preview-logo">
                    <Icon size={23} />
                  </span>

                  <span className="project-preview-number">
                    0{project.id}
                  </span>
                </div>

                <div className="project-preview-center">
                  <Icon size={55} strokeWidth={1.2} />
                  <span>{project.title}</span>
                </div>

                <span className="project-preview-decoration">
                  &lt; / &gt;
                </span>
              </div>

              <div className="project-info">

                <div className="project-meta">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className={`project-status ${project.type}`}>
                    {project.status}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-actions">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Code2 size={17} />
                      GitHub
                      <ExternalLink size={14} />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={17} />
                      Demo
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="project-private">
                      <FolderCode size={17} />
                      {isSpanish ? 'Información disponible' : 'Details available'}
                    </span>
                  )}

                </div>

              </div>

            </article>
          );
        })}

      </div>

      <div className="projects-github">
        <Code2 size={25} />

        <div>
          <h3>
            {isSpanish
              ? '¿Quieres conocer más de mi trabajo?'
              : 'Want to see more of my work?'}
          </h3>

          <p>
            {isSpanish
              ? 'Visita mi perfil de GitHub para conocer mis repositorios.'
              : 'Visit my GitHub profile to explore my repositories.'}
          </p>
        </div>

        <a
          href="https://github.com/GabrielBecuar"
          target="_blank"
          rel="noreferrer"
          className="button-primary"
        >
          GitHub
          <ExternalLink size={16} />
        </a>
      </div>

    </section>
  );
}

export default Projects;
