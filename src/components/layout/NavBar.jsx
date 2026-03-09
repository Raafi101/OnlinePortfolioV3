import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { resumeDocument } from '../../data/documents';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Credentials', to: '/credentials' },
  { label: 'Contact', to: '/contact' }
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='nav-shell'>
      <div className='container nav-inner'>
        <Link to='/' className='brand' onClick={closeMenu}>
          <img
            src='/assets/rSquaredLogoFinal.png'
            alt='RR monogram logo'
            className='brand-mark'
          />
          <span className='brand-text'>Raafi Rahman</span>
        </Link>

        <nav className='nav-links desktop-only' aria-label='Primary navigation'>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className='nav-actions desktop-only'>
          <a
            href={resumeDocument.href}
            target={resumeDocument.target}
            rel={resumeDocument.rel}
            className='btn btn-primary'
          >
            {resumeDocument.navLabel}
          </a>
        </div>

        <button
          type='button'
          className='menu-toggle mobile-only'
          aria-expanded={menuOpen}
          aria-controls='mobile-menu'
          aria-label='Toggle menu'
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={menuOpen ? 'menu-icon menu-icon-open' : 'menu-icon'} aria-hidden='true'>
            <span />
            <span />
            <span />
          </span>
          <span className='menu-label'>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div
        id='mobile-menu'
        className={menuOpen ? 'mobile-panel mobile-panel-open mobile-only' : 'mobile-panel mobile-only'}
      >
        <nav className='mobile-nav' aria-label='Mobile navigation'>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'mobile-link mobile-link-active' : 'mobile-link'
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}

          <a
            href={resumeDocument.href}
            target={resumeDocument.target}
            rel={resumeDocument.rel}
            className='btn btn-primary mobile-resume'
            onClick={closeMenu}
          >
            {resumeDocument.hasSecureLink ? 'Open Resume PDF' : 'Request Resume'}
          </a>
        </nav>
      </div>
    </header>
  );
}
