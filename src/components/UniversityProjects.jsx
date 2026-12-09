import { ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectImage from './ProjectImage.jsx';
import { universityGroups } from '../data/universityProjects.js';

export default function UniversityProjects() {
  useEffect(() => {
    const categoryId = window.location.hash.slice(1);
    if (!universityGroups.some(({ id }) => id === categoryId)) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(categoryId)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="university-projects">
      <nav className="university-categories" aria-label="University project categories">
        {universityGroups.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>{title}</a>
        ))}
      </nav>

      {universityGroups.map(({ id, title, note, items }) => (
        <section className="university-group" id={id} key={id} aria-labelledby={`${id}-heading`}>
          <h2 id={`${id}-heading`}>{title}</h2>
          {note ? <p className="university-note">{note}</p> : null}
          <div className="university-grid">
            {items.map((project) => <UniversityProjectCard key={project.title} project={project} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

function UniversityProjectCard({ project }) {
  return (
    <article className="university-card">
      {project.image ? (
        <ProjectImage
          project={project}
          variant={project.containImage ? 'coursework-contained' : 'coursework'}
          showCaption={false}
          loading="lazy"
        />
      ) : null}
      <div className="university-card-body">
        {project.cardContext ? <p className="eyebrow">{project.cardContext}</p> : null}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="university-card-links">
          {project.slug ? (
            <Link
              className="text-link"
              to={`/projects/${project.slug}`}
              state={{ fromUniversity: true }}
              aria-label={`View project – ${project.title}`}
            >
              View Project
            </Link>
          ) : project.links.map(({ href, label }) => (
            <a
              key={href}
              className="text-link"
              href={href}
              aria-label={`${label} – ${project.title} (opens in a new tab)`}
              target="_blank"
              rel="noreferrer noopener"
            >
              {label}
              <ExternalLink aria-hidden="true" size={14} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
