import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    transition: 'background 0.3s, box-shadow 0.3s',
    padding: '0 2rem',
  },
  navScrolled: {
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 1px 0 rgba(0,0,0,0.08)',
  },
  inner: {
    maxWidth: '1120px',
    margin: '0 auto',
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  logoMark: {
    width: '32px',
    height: '32px',
    background: 'var(--accent)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: '14px',
    fontFamily: 'var(--font-display)',
    letterSpacing: '-0.5px',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: '17px',
    color: 'var(--black)',
    letterSpacing: '-0.3px',
  },
  cta: {
    background: 'var(--black)',
    color: 'white',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background 0.2s, transform 0.15s',
    textDecoration: 'none',
    display: 'inline-block',
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isApply = location.pathname === '/apply';

  return (
    <nav style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <div style={styles.logoMark}>A</div>
          <span style={styles.logoText}>AdVantage Media</span>
        </Link>
        {!isApply && (
          <Link
            to="/apply"
            style={styles.cta}
            onMouseEnter={e => e.target.style.background = '#222'}
            onMouseLeave={e => e.target.style.background = 'var(--black)'}
          >
            Apply to Work With Us
          </Link>
        )}
      </div>
    </nav>
  );
}
