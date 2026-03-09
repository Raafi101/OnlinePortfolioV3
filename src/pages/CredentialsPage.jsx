import SectionHeader from '../components/ui/SectionHeader';
import { credentials, skills } from '../data/skills';
import { documentsSecurityMessage, resumeDocument, transcriptDocument } from '../data/documents';

const skillSections = [
  { title: 'Programming Languages', values: skills.languages },
  { title: 'Machine Learning Stack', values: skills.ml },
  { title: 'Cloud and Data Platforms', values: skills.cloud },
  { title: 'Analytics and Delivery', values: skills.analytics },
  { title: 'Domain Expertise', values: skills.domain }
];

export default function CredentialsPage() {
  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader
          eyebrow='Credentials'
          title='Education, strengths, and supporting documents'
          subtitle='A concise view of credentials relevant to data science, fraud detection, and risk-focused analytics roles.'
        />

        <div className='credential-grid'>
          <article className='surface-card'>
            <h3>Core Credentials</h3>
            <ul className='simple-list'>
              {credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className='surface-card' id='resume'>
            <h3>Resume and Transcript</h3>
            <p className='muted'>{documentsSecurityMessage}</p>
            <div className='doc-actions'>
              <a
                href={resumeDocument.href}
                target={resumeDocument.target}
                rel={resumeDocument.rel}
                className='btn btn-primary'
              >
                {resumeDocument.openLabel}
              </a>
              <a
                href={transcriptDocument.href}
                target={transcriptDocument.target}
                rel={transcriptDocument.rel}
                className='btn btn-ghost'
              >
                {transcriptDocument.openLabel}
              </a>
            </div>
          </article>

          <article className='surface-card'>
            <h3>Current Focus</h3>
            <ul className='simple-list'>
              <li>Fraud decisioning and alert prioritization</li>
              <li>Model explainability and governance</li>
              <li>Productionized ML with measurable business impact</li>
            </ul>
          </article>
        </div>

        <div className='skill-columns'>
          {skillSections.map((section) => (
            <article key={section.title} className='surface-card'>
              <h3>{section.title}</h3>
              <div className='skill-tags'>
                {section.values.map((value) => (
                  <span key={value} className='pill'>
                    {value}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
