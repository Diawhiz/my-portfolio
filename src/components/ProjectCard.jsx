const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      {/* CRITICAL: Added / prefix for public folder image access */}
      <img src={`/${project.imgSrc}`} alt={project.altText} loading="lazy" /> 
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
          {project.linkText}
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;