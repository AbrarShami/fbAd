import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const s = {
  page: { minHeight: '100vh', background: 'var(--gray-50)', display: 'flex', flexDirection: 'column' },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '120px 2rem 80px',
  },
  card: {
    background: 'var(--white)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-xl)',
    padding: 'clamp(36px, 6vw, 64px)',
    maxWidth: '560px',
    width: '100%',
    boxShadow: 'var(--shadow-md)',
    textAlign: 'center',
  },
  iconWrap: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'var(--success-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
    fontSize: '28px',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(24px, 4vw, 34px)',
    color: 'var(--black)',
    letterSpacing: '-0.8px',
    marginBottom: '14px',
    lineHeight: '1.2',
  },
  body: {
    fontSize: '15px',
    color: 'var(--gray-600)',
    lineHeight: '1.7',
    marginBottom: '32px',
  },
  steps: {
    background: 'var(--gray-50)',
    border: '1px solid var(--gray-100)',
    borderRadius: 'var(--radius-lg)',
    padding: '20px 24px',
    marginBottom: '32px',
    textAlign: 'left',
  },
  stepsTitle: { fontSize: '12px', fontWeight: '600', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' },
  stepItem: { display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '10px', fontSize: '14px', color: 'var(--gray-800)' },
  stepNum: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    background: 'var(--accent-light)',
    color: 'var(--accent)',
    fontSize: '11px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: '1px',
  },
  btn: {
    background: 'var(--black)',
    color: 'white',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '13px 28px',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'background 0.2s',
  },
};

export default function ThankYouPage() {
  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.main}>
        <div style={s.card}>
          <div style={s.iconWrap}>✅</div>
          <h1 style={s.title}>Application received!</h1>
          <p style={s.body}>
            Thank you for applying to work with AdVantage Media. We've received your answers and our team will review your application carefully.
          </p>
          <div style={s.steps}>
            <div style={s.stepsTitle}>What happens next</div>
            {[
              'We review your application within 1–2 business days.',
              'If it looks like a strong fit, we\'ll reach out to schedule a free strategy call.',
              'On the call we\'ll confirm your goals and outline what a partnership looks like.',
            ].map((text, i) => (
              <div key={i} style={s.stepItem}>
                <span style={s.stepNum}>{i + 1}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <Link
            to="/"
            style={s.btn}
            onMouseEnter={e => e.target.style.background = '#222'}
            onMouseLeave={e => e.target.style.background = 'var(--black)'}
          >
            ← Back to AdVantage Media
          </Link>
        </div>
      </div>
    </div>
  );
}
