
import {
  ExternalLink,
  FolderCode,
  Stethoscope,
  Globe,
  Code2,
  MapPin,
  ShoppingBag,
  LayoutTemplate,
  Smile,
  Palette
} from 'lucide-react';

function Projects({ language }) {
  const isSpanish = language === 'es';

  const projects = [
    {
      id: 1,
      title: 'Clínica Integral',
      category: isSpanish ? 'Sistema de gestión clínica' : 'Clinical Management System',
      description: isSpanish
        ? 'Aplicación web para administrar citas, pacientes, consultas y usuarios. Incluye permisos por roles, disponibilidad médica, mensajería y generación de reportes.'
        : 'Web application for managing appointments, patients, consultations and users. Includes role-based permissions, doctor availability, messaging and report generation.',
      technologies: ['React', 'Supabase', 'JavaScript', 'CSS'],
      icon: Stethoscope,
      status: isSpanish ? 'En desarrollo' : 'In Development',
      type: 'personal',
      demo: null
    },
    {
      id: 2,
      title: 'Localia',
      category: isSpanish ? 'Plataforma digital' : 'Digital Platform',
      description: isSpanish
        ? 'Plataforma orientada a dar visibilidad a negocios y facilitar que las personas descubran establecimientos y servicios.'
        : 'A platform designed to improve business visibility and help people discover local establishments and services.',
      technologies: ['Angular', 'TypeScript'],
      icon: MapPin,
      status: isSpanish ? 'En desarrollo' : 'In Development',
      type: 'personal',
      demo: null
    },
    {
      id: 3,
      title: 'FUERA DE LÍNEA',
      category: isSpanish ? 'Sitio web de marca' : 'Brand Website',
      description: isSpanish
        ? 'Sitio web para una marca de ropa y calzado con una identidad visual inspirada en la estética retro. Presenta sus productos y el flujo de pedidos; los pagos en línea aún no están habilitados.'
        : 'Website for a clothing and footwear brand with a visual identity inspired by retro aesthetics. Presents its products and order workflow; online payments are not enabled yet.',
      technologies: [],
      icon: ShoppingBag,
      status: isSpanish ? 'Publicado' : 'Live',
      type: 'personal',
      demo: 'https://fuera-de-linea.vercel.app'
    },
    {
      id: 4,
      title: 'Sonrisa Dental',
      category: isSpanish ? 'Sitio web para clínica dental' : 'Dental Clinic Website',
      description: isSpanish
        ? 'Sitio web para presentar los servicios de una clínica dental, su información y los medios de contacto para pacientes interesados.'
        : 'Website presenting a dental clinic’s services, information and contact options for prospective patients.',
      technologies: [],
      icon: Smile,
      status: isSpanish ? 'Publicado' : 'Live',
      type: 'personal',
      demo: 'https://sonrisa-dental-alpha.vercel.app'
    },
    {
      id: 5,
      title: 'Digital Creativo',
      category: isSpanish ? 'Sitio web de marca' : 'Brand Website',
      description: isSpanish
        ? 'Sitio web de la marca Digital Creativo, enfocado en presentar servicios de desarrollo web y edición de video.'
        : 'Website for the Digital Creativo brand, focused on presenting web development and video editing services.',
      technologies: [],
      icon: Palette,
      status: isSpanish ? 'Publicado' : 'Live',
      type: 'personal',
      demo: 'https://digital-creativo.vercel.app'
    },
    {
      id: 6,
      title: isSpanish ? 'Plantilla web para negocios' : 'Business Website Template',
      category: isSpanish ? 'Desarrollo web' : 'Web Development',
      description: isSpanish
        ? 'Plantilla web reutilizable para crear sitios de negocios y presentar información, servicios y medios de contacto de forma clara y organizada.'
        : 'Reusable website template for businesses, designed to present information, services and contact details clearly and consistently.',
      technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
      icon: LayoutTemplate,
      status: isSpanish ? 'Proyecto realizado' : 'Completed Project',
      type: 'personal',
      demo: null
    },
    {
      id: 7,
      title: isSpanish ? 'Otros sitios WordPress' : 'Other WordPress Websites',
      category: isSpanish ? 'Desarrollo web para clientes' : 'Client Web Development',
      description: isSpanish
        ? 'Selección de sitios web realizados para distintos proyectos y clientes mediante WordPress y personalización de sus páginas.'
        : 'A selection of websites created for different projects and clients using WordPress and customized page layouts.',
      technologies: ['WordPress', 'HTML', 'CSS'],
      icon: Globe,
      status: isSpanish ? 'Proyectos realizados' : 'Completed Projects',
      type: 'personal',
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
            ? 'Una selección de proyectos personales y desarrollos web en los que he trabajado.'
            : 'A selection of personal projects and web developments I have worked on.'}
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

                {project.technologies.length > 0 && (
                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-actions">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={17} />
                      {isSpanish ? 'Ver sitio' : 'Visit website'}
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="project-private">
                      <FolderCode size={17} />
                      {isSpanish
                        ? 'Información del proyecto'
                        : 'Project information'}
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
