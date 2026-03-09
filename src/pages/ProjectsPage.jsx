import { useMemo, useState } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';
import { projects } from '../data/projects';

export default function ProjectsPage() {
  const [activeTrack, setActiveTrack] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const tracks = useMemo(() => ['All', ...new Set(projects.map((project) => project.track))], []);

  const categories = useMemo(() => {
    const scoped = activeTrack === 'All' ? projects : projects.filter((project) => project.track === activeTrack);
    return ['All', ...new Set(scoped.map((project) => project.category))];
  }, [activeTrack]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects
      .filter((project) => {
        const matchesTrack = activeTrack === 'All' || project.track === activeTrack;
        const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
        const matchesFeatured = !featuredOnly || project.featured;
        const matchesQuery =
          normalizedQuery.length === 0 ||
          project.title.toLowerCase().includes(normalizedQuery) ||
          project.summary.toLowerCase().includes(normalizedQuery) ||
          project.impact.toLowerCase().includes(normalizedQuery) ||
          project.stack.join(' ').toLowerCase().includes(normalizedQuery);

        return matchesTrack && matchesCategory && matchesFeatured && matchesQuery;
      })
      .sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
  }, [activeTrack, activeCategory, featuredOnly, normalizedQuery]);

  const portfolioSummary = useMemo(() => {
    const byTrack = projects.reduce((acc, project) => {
      acc[project.track] = (acc[project.track] || 0) + 1;
      return acc;
    }, {});

    return [
      { label: 'Total Projects', value: projects.length },
      { label: 'Fraud and Risk', value: byTrack['Fraud & Risk'] || 0 },
      { label: 'Coding Builds', value: byTrack.Coding || 0 },
      { label: 'CAD and Design', value: (byTrack.CAD || 0) + (byTrack.Design || 0) }
    ];
  }, []);

  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader
          eyebrow='Portfolio'
          title='Projects and technical case studies'
          subtitle='Browse fraud-focused work, machine learning projects, CAD builds, and design deliverables.'
        />

        <div className='portfolio-metrics'>
          {portfolioSummary.map((item) => (
            <article key={item.label} className='mini-stat'>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>

        <div className='projects-toolbar'>
          <div>
            <p className='filter-label'>Track</p>
            <div className='filter-group'>
              {tracks.map((track) => (
                <button
                  key={track}
                  type='button'
                  className={activeTrack === track ? 'chip chip-active' : 'chip'}
                  onClick={() => {
                    setActiveTrack(track);
                    setActiveCategory('All');
                  }}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className='filter-label'>Category</p>
            <div className='filter-group'>
              {categories.map((category) => (
                <button
                  key={category}
                  type='button'
                  className={activeCategory === category ? 'chip chip-active' : 'chip'}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className='toolbar-row'>
            <label className='search-wrap' htmlFor='project-search'>
              <span className='visually-hidden'>Search projects</span>
              <input
                id='project-search'
                type='search'
                className='search-input'
                placeholder='Search by project, stack, or impact'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>

            <button
              type='button'
              className={featuredOnly ? 'chip chip-active' : 'chip'}
              onClick={() => setFeaturedOnly((prev) => !prev)}
            >
              Featured Only
            </button>
          </div>
        </div>

        <p className='result-count'>{filteredProjects.length} project(s) shown</p>

        <div className='project-grid project-grid-masonry'>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <p className='empty-state'>No matches found. Try a different filter or search term.</p>
        ) : null}
      </div>
    </section>
  );
}
