import SectionHeader from '../components/ui/SectionHeader';
import { timeline } from '../data/timeline';

export default function ExperiencePage() {
  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader
          eyebrow='Experience'
          title='Professional timeline'
          subtitle='Progression across fraud analytics, software engineering, and applied data science.'
        />

        <div className='timeline-list'>
          {timeline.map((item) => (
            <article key={`${item.period}-${item.title}`} className='timeline-item'>
              <div className='timeline-meta'>
                <p className='timeline-period'>{item.period}</p>
                <h3>{item.title}</h3>
                <p className='timeline-org'>{item.organization}</p>
              </div>
              <ul className='timeline-points'>
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
