import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import UniversityProjects from '../components/UniversityProjects.jsx';
import { projects } from '../data/siteData.js';

const tabs = [
  { id: 'professional', label: 'Professional Projects' },
  { id: 'university', label: 'University Projects' },
];

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'university' ? 1 : 0;
  const tabButtons = useRef([]);

  function selectTab(index) {
    if (index === activeTab) return;

    const nextParams = new URLSearchParams(searchParams);
    if (tabs[index].id === 'university') {
      nextParams.set('tab', 'university');
    } else {
      nextParams.delete('tab');
    }
    setSearchParams(nextParams, { replace: true });
  }

  function handleTabKey(event, index) {
    const lastTab = tabs.length - 1;
    const destination = {
      ArrowLeft: index === 0 ? lastTab : index - 1,
      ArrowRight: index === lastTab ? 0 : index + 1,
      Home: 0,
      End: lastTab,
    }[event.key];

    if (destination === undefined) return;

    event.preventDefault();
    selectTab(destination);
    tabButtons.current[destination].focus();
  }

  return (
    <>
      <PageMeta
        title="Work | Dilasa Yaman"
        description="Explore web design and development case studies by Dilasa Yaman."
      />
      <PageHero eyebrow="Work" title="Case Studies in Design and Development" variant="interior">
        <p>Selected work in WordPress development, responsive design, and collaborative front-end development.</p>
      </PageHero>
      <section className="section section-cream work-projects-section">
        <div className="container">
          <div className="project-tabs" role="tablist" aria-label="Project categories">
            {tabs.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(button) => { tabButtons.current[index] = button; }}
                type="button"
                role="tab"
                id={`${id}-tab`}
                aria-controls={`${id}-panel`}
                aria-selected={activeTab === index}
                tabIndex={activeTab === index ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="professional-panel"
            aria-labelledby="professional-tab"
            tabIndex={0}
            hidden={activeTab !== 0}
          >
            <div className="project-list">
              {projects.filter((project) => project.showOnWork !== false).map((project) => (
                <ProjectCard key={project.slug} project={project} headingLevel="h2" />
              ))}
            </div>
          </div>

          <div
            role="tabpanel"
            id="university-panel"
            aria-labelledby="university-tab"
            tabIndex={0}
            hidden={activeTab !== 1}
          >
            {activeTab === 1 ? <UniversityProjects /> : null}
          </div>
        </div>
      </section>
    </>
  );
}
