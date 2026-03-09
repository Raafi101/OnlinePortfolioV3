import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='footer-shell'>
      <div className='container footer-grid'>
        <div>
          <h2 className='footer-name'>{profile.name}</h2>
          <p className='footer-copy'>
            Fraud-focused data scientist building practical machine learning systems for risk and credit-card security.
          </p>
        </div>

        <div className='footer-links'>
          <Link to='/projects' className='footer-link'>
            Projects
          </Link>
          <Link to='/experience' className='footer-link'>
            Experience
          </Link>
          <Link to='/credentials' className='footer-link'>
            Credentials
          </Link>
          <Link to='/contact' className='footer-link'>
            Contact
          </Link>
        </div>

        <div className='footer-links'>
          <a href={`mailto:${profile.email}`} className='footer-link'>
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='footer-link'
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target='_blank'
            rel='noopener noreferrer'
            className='footer-link'
          >
            GitHub
          </a>
        </div>
      </div>

      <div className='container footer-bottom'>
        <span>© {year} Raafi Rahman. All rights reserved.</span>
      </div>
    </footer>
  );
}
