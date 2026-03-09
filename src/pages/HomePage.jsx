import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';
import { profile, quickStats, valuePillars } from '../data/profile';
import { projects } from '../data/projects';
import { resumeDocument } from '../data/documents';

function getFraudExperience() {
  const start = new Date('2023-06-01');
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());

  if (now.getDate() < start.getDate()) {
    months -= 1;
  }

  const years = Math.floor(months / 12);
  const remMonths = months % 12;

  if (years <= 0) {
    return `${remMonths} ${remMonths === 1 ? 'month' : 'months'}`;
  }

  const yearLabel = `${years} ${years === 1 ? 'year' : 'years'}`;

  if (remMonths === 0) {
    return yearLabel;
  }

  return `${yearLabel} and ${remMonths} ${remMonths === 1 ? 'month' : 'months'}`;
}

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 4);

  return (
    <>
      <section className='hero section'>
        <div className='container hero-grid'>
          <div className='hero-copy'>
            <p className='eyebrow'>Open to data science and ML opportunities</p>
            <h1 className='hero-title'>
              Data scientist focused on credit card fraud, risk analytics, and production machine learning.
            </h1>
            <p className='hero-subtitle'>
              I am {profile.name}, a {profile.role} based in {profile.location}. I build models and decision workflows
              that improve capture rates, reduce analyst workload, and stay practical in regulated business settings.
            </p>

            <div className='hero-cta'>
              <Link to='/projects' className='btn btn-primary'>
                Explore Portfolio
              </Link>
              <Link to='/experience' className='btn btn-ghost'>
                View Experience
              </Link>
              <a
                href={resumeDocument.href}
                target={resumeDocument.target}
                rel={resumeDocument.rel}
                className='btn btn-ghost'
              >
                {resumeDocument.hasSecureLink ? 'Download Resume' : 'Request Resume'}
              </a>
            </div>

            <div className='hero-stats'>
              <article className='stat-card'>
                <h3>{getFraudExperience()}</h3>
                <p>In card fraud and credit-risk analytics</p>
              </article>
              {quickStats.map((stat) => (
                <article key={stat.label} className='stat-card'>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div className='hero-visual'>
            <div className='profile-frame'>
              <img src='/assets/washington_cropped.jpg' alt='Portrait of Raafi Rahman' className='profile-image' />
            </div>
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='container'>
          <SectionHeader
            eyebrow='Approach'
            title='How I deliver impact'
            subtitle='A blend of statistical depth, engineering discipline, and business-aware execution.'
          />
          <div className='value-grid'>
            {valuePillars.map((pillar) => (
              <article key={pillar.title} className='value-card'>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='container'>
          <SectionHeader
            eyebrow='Featured Work'
            title='Highlights across fraud, ML, and engineering'
            subtitle='Selected projects that represent production impact and technical range.'
          />
          <div className='project-grid'>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className='center-row'>
            <Link to='/projects' className='btn btn-primary'>
              Browse Full Project Library
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

