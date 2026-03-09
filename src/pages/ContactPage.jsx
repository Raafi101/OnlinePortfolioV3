import SectionHeader from '../components/ui/SectionHeader';
import { profile } from '../data/profile';

export default function ContactPage() {
  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader
          eyebrow='Contact'
          title='Let’s connect'
          subtitle='If you are hiring for data science, machine learning, or fraud analytics roles, I would love to connect.'
        />

        <div className='contact-grid'>
          <article className='surface-card'>
            <h3>Email</h3>
            <p className='muted'>Best for direct conversations and interview coordination.</p>
            <div className='contact-actions'>
              <a href={`mailto:${profile.email}`} className='btn btn-primary'>
                {profile.email}
              </a>
            </div>
          </article>

          <article className='surface-card'>
            <h3>Professional Profiles</h3>
            <p className='muted'>See code, project history, and professional background.</p>
            <div className='inline-actions contact-actions'>
              <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' className='btn btn-ghost'>
                LinkedIn
              </a>
              <a href={profile.github} target='_blank' rel='noopener noreferrer' className='btn btn-ghost'>
                GitHub
              </a>
            </div>
          </article>

          <article className='surface-card'>
            <h3>What I’m targeting</h3>
            <ul className='simple-list'>
              <li>Senior Data Scientist / Data Scientist roles</li>
              <li>Fraud detection and risk analytics teams</li>
              <li>Applied machine learning and decisioning platforms</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
