import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

/* ── Inline styles ── */
const s = {
  page: { background: 'var(--white)', overflowX: 'hidden' },

  /* Hero */
  hero: {
    paddingTop: '140px',
    paddingBottom: '100px',
    paddingLeft: '2rem',
    paddingRight: '2rem',
    maxWidth: '1120px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '80px',
    alignItems: 'center',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--accent-light)',
    color: 'var(--accent)',
    borderRadius: '100px',
    padding: '6px 14px',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '24px',
    border: '1px solid rgba(26,86,219,0.15)',
  },
  heroDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--accent)',
    display: 'inline-block',
    animation: 'pulse 2s infinite',
  },
  heroHeadline: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(38px, 4.5vw, 56px)',
    lineHeight: '1.1',
    letterSpacing: '-1.5px',
    color: 'var(--black)',
    marginBottom: '20px',
  },
  heroEm: {
    fontStyle: 'italic',
    color: 'var(--accent)',
  },
  heroSub: {
    fontSize: '17px',
    color: 'var(--gray-600)',
    lineHeight: '1.7',
    marginBottom: '36px',
    maxWidth: '440px',
  },
  heroActions: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    background: 'var(--black)',
    color: 'white',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '14px 28px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background 0.2s, transform 0.15s',
  },
  btnSecondary: {
    background: 'transparent',
    color: 'var(--gray-600)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '14px 20px',
    fontSize: '15px',
    fontWeight: '400',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s',
  },
  heroStats: {
    display: 'flex',
    gap: '32px',
    marginTop: '48px',
    paddingTop: '32px',
    borderTop: '1px solid var(--gray-100)',
  },
  statItem: { display: 'flex', flexDirection: 'column', gap: '2px' },
  statNum: {
    fontFamily: 'var(--font-display)',
    fontSize: '28px',
    color: 'var(--black)',
    letterSpacing: '-0.5px',
  },
  statLabel: { fontSize: '13px', color: 'var(--gray-400)' },

  /* Hero visual */
  heroVisual: {
    position: 'relative',
  },
  dashCard: {
    background: 'var(--white)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-xl)',
    padding: '28px',
    boxShadow: 'var(--shadow-lg)',
  },
  dashHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  dashTitle: { fontSize: '13px', fontWeight: '500', color: 'var(--gray-600)' },
  dashBadgeGreen: {
    background: 'var(--success-bg)',
    color: 'var(--success)',
    borderRadius: '100px',
    padding: '3px 10px',
    fontSize: '12px',
    fontWeight: '500',
  },
  dashMetrics: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '20px',
  },
  dashMetric: {
    background: 'var(--gray-50)',
    borderRadius: 'var(--radius-md)',
    padding: '14px 16px',
  },
  dashMetricLabel: { fontSize: '11px', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' },
  dashMetricVal: { fontSize: '22px', fontWeight: '600', color: 'var(--black)', letterSpacing: '-0.5px' },
  dashMetricChange: { fontSize: '11px', color: 'var(--success)', marginTop: '2px' },
  barChart: { marginTop: '4px' },
  barRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' },
  barLabel: { fontSize: '11px', color: 'var(--gray-400)', width: '28px', textAlign: 'right', flexShrink: 0 },
  barTrack: { flex: 1, height: '8px', background: 'var(--gray-100)', borderRadius: '100px', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: '100px', background: 'var(--accent)', transition: 'width 1s ease' },
  barVal: { fontSize: '11px', color: 'var(--gray-600)', width: '36px', flexShrink: 0 },

  floatCard1: {
    position: 'absolute',
    top: '-16px',
    right: '-20px',
    background: 'white',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '12px 16px',
    boxShadow: 'var(--shadow-md)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  floatCard2: {
    position: 'absolute',
    bottom: '24px',
    left: '-24px',
    background: 'white',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '12px 16px',
    boxShadow: 'var(--shadow-md)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  /* Logos */
  logosSection: {
    borderTop: '1px solid var(--gray-100)',
    borderBottom: '1px solid var(--gray-100)',
    padding: '28px 2rem',
  },
  logosInner: {
    maxWidth: '1120px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '40px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  logosLabel: { fontSize: '12px', color: 'var(--gray-400)', fontWeight: '500', letterSpacing: '0.5px', textTransform: 'uppercase', flexShrink: 0 },
  logoItem: {
    fontSize: '14px',
    color: 'var(--gray-400)',
    fontWeight: '600',
    letterSpacing: '-0.3px',
    opacity: '0.7',
  },

  /* Section */
  section: {
    padding: '80px 2rem',
    maxWidth: '1120px',
    margin: '0 auto',
  },
  sectionTag: {
    fontSize: '12px',
    fontWeight: '500',
    color: 'var(--accent)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '12px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(28px, 3.5vw, 40px)',
    letterSpacing: '-1px',
    color: 'var(--black)',
    lineHeight: '1.15',
    marginBottom: '16px',
  },
  sectionSub: {
    fontSize: '17px',
    color: 'var(--gray-600)',
    lineHeight: '1.7',
    maxWidth: '540px',
    marginBottom: '56px',
  },

  /* Services */
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
  },
  serviceCard: {
    background: 'var(--white)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px',
    transition: 'box-shadow 0.2s, transform 0.2s, border-color 0.2s',
    cursor: 'default',
  },
  serviceIcon: {
    width: '44px',
    height: '44px',
    borderRadius: 'var(--radius-md)',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
  },
  serviceTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '18px',
    color: 'var(--black)',
    marginBottom: '8px',
    letterSpacing: '-0.3px',
  },
  serviceDesc: {
    fontSize: '14px',
    color: 'var(--gray-600)',
    lineHeight: '1.65',
  },

  /* Process */
  processLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '80px',
    alignItems: 'center',
  },
  processSteps: { display: 'flex', flexDirection: 'column', gap: '0' },
  processStep: {
    display: 'flex',
    gap: '20px',
    paddingBottom: '28px',
    position: 'relative',
  },
  processNum: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '2px solid var(--gray-200)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--gray-600)',
    flexShrink: 0,
    background: 'white',
    zIndex: 1,
    transition: 'border-color 0.2s, color 0.2s',
  },
  processNumActive: {
    borderColor: 'var(--accent)',
    color: 'var(--accent)',
    background: 'var(--accent-light)',
  },
  processLine: {
    position: 'absolute',
    left: '17px',
    top: '36px',
    bottom: 0,
    width: '2px',
    background: 'var(--gray-100)',
  },
  processContent: { paddingTop: '6px' },
  processTitle: { fontWeight: '500', color: 'var(--black)', fontSize: '15px', marginBottom: '4px' },
  processDesc: { fontSize: '14px', color: 'var(--gray-600)', lineHeight: '1.6' },

  /* Results card */
  resultsCard: {
    background: 'var(--gray-50)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-xl)',
    padding: '36px',
  },
  resultItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '20px 0',
    borderBottom: '1px solid var(--gray-200)',
  },
  resultLabel: { fontSize: '13px', color: 'var(--gray-600)', marginBottom: '4px' },
  resultBusiness: { fontSize: '15px', fontWeight: '500', color: 'var(--black)' },
  resultNum: {
    fontFamily: 'var(--font-display)',
    fontSize: '28px',
    color: 'var(--success)',
    letterSpacing: '-0.5px',
  },
  resultSub: { fontSize: '11px', color: 'var(--gray-400)', textAlign: 'right', marginTop: '2px' },

  /* Testimonials */
  testimonialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
  },
  testimonialCard: {
    background: 'var(--white)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px',
  },
  stars: { color: '#f59e0b', fontSize: '14px', marginBottom: '14px', letterSpacing: '2px' },
  testimonialText: { fontSize: '14px', color: 'var(--gray-800)', lineHeight: '1.7', marginBottom: '20px', fontStyle: 'italic' },
  testimonialAuthor: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '600',
  },
  authorName: { fontSize: '13px', fontWeight: '500', color: 'var(--black)' },
  authorRole: { fontSize: '12px', color: 'var(--gray-400)' },

  /* FAQ */
  faqList: { display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '720px', margin: '0 auto' },
  faqItem: { borderBottom: '1px solid var(--gray-100)' },
  faqQ: {
    width: '100%',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    padding: '20px 0',
    fontSize: '16px',
    fontWeight: '500',
    color: 'var(--black)',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqA: { fontSize: '15px', color: 'var(--gray-600)', lineHeight: '1.7', paddingBottom: '20px' },

  /* CTA Band */
  ctaBand: {
    background: 'var(--black)',
    padding: '80px 2rem',
  },
  ctaBandInner: {
    maxWidth: '680px',
    margin: '0 auto',
    textAlign: 'center',
  },
  ctaBandTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(30px, 4vw, 46px)',
    color: 'white',
    lineHeight: '1.15',
    letterSpacing: '-1px',
    marginBottom: '16px',
  },
  ctaBandSub: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.55)',
    marginBottom: '36px',
    lineHeight: '1.7',
  },
  ctaBandBtn: {
    background: 'white',
    color: 'var(--black)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '15px 32px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'opacity 0.2s',
  },

  /* Footer */
  footer: {
    borderTop: '1px solid var(--gray-100)',
    padding: '32px 2rem',
  },
  footerInner: {
    maxWidth: '1120px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  footerLogo: {
    fontFamily: 'var(--font-display)',
    fontSize: '16px',
    color: 'var(--black)',
  },
  footerCopy: { fontSize: '13px', color: 'var(--gray-400)' },
};

/* ── Data ── */
const SERVICES = [
  { icon: '🎯', bg: '#ebf0ff', title: 'Campaign Strategy', desc: 'Data-driven Facebook ad strategies built around your specific offer, audience, and revenue goals.' },
  { icon: '✍️', bg: '#f0fdf4', title: 'Ad Creative & Copy', desc: 'Scroll-stopping creatives and conversion-focused copy that speaks directly to your ideal buyer.' },
  { icon: '📊', bg: '#fef9ec', title: 'Full Funnel Management', desc: 'We manage every stage — awareness, retargeting, and conversion — to maximize your ad spend.' },
  { icon: '🔬', bg: '#fdf2f8', title: 'A/B Testing', desc: 'Continuous split testing of audiences, creatives, and offers to find the highest-performing combinations.' },
  { icon: '📈', bg: '#f0fdf4', title: 'Scaling & Optimization', desc: 'Once profitable, we systematically scale your campaigns while protecting your ROAS.' },
  { icon: '📋', bg: '#eff6ff', title: 'Transparent Reporting', desc: 'Weekly reports with clear metrics — no fluff, no hiding behind vanity numbers.' },
];

const PROCESS = [
  { num: '01', title: 'Discovery Call', desc: 'We learn about your business, goals, target audience, and current ad performance.' },
  { num: '02', title: 'Audit & Strategy', desc: 'We audit your existing assets and build a custom ad strategy before spending a dollar.' },
  { num: '03', title: 'Launch & Learn', desc: 'Initial campaigns go live with close monitoring and rapid iteration in the first 30 days.' },
  { num: '04', title: 'Scale & Report', desc: 'Once winners are found, we scale confidently with full weekly transparency.' },
];

const RESULTS = [
  { label: 'E-commerce Brand', business: 'Fashion Retailer', stat: '4.8× ROAS', sub: 'on $30k/mo spend' },
  { label: 'Local Service Business', business: 'Home Services Co.', stat: '61 leads/wk', sub: 'avg. $12 cost per lead' },
  { label: 'Online Course Creator', business: 'Education Platform', stat: '$184k revenue', sub: 'in a single launch' },
];

const TESTIMONIALS = [
  { text: 'Before AdVantage, we were burning money on ads with zero ROI. Within 60 days they turned our account profitable. Now we spend more because it actually works.', name: 'Sarah M.', role: 'E-commerce Founder', initials: 'SM', bg: '#ebf0ff', color: '#1a56db' },
  { text: 'The level of detail in their reporting is incredible. I finally understand where every dollar is going and what it\'s generating. Highly recommend.', name: 'James K.', role: 'SaaS CEO', initials: 'JK', bg: '#f0fdf4', color: '#14774a' },
  { text: 'They don\'t take on clients they can\'t help. That honesty upfront built my trust. 8 months later, they\'re still our only agency.', name: 'Priya T.', role: 'Course Creator', initials: 'PT', bg: '#fdf2f8', color: '#be185d' },
];

const FAQS = [
  { q: 'What ad spend do you require as a minimum?', a: 'We work best with businesses spending at least $3,000/month on Facebook ads. Below this threshold, there isn\'t enough data to optimize effectively and deliver meaningful results.' },
  { q: 'How long before I see results?', a: 'Facebook\'s algorithm typically needs 2–4 weeks of learning. Most clients see meaningful improvements within 45–60 days. We\'re transparent about this timeline upfront.' },
  { q: 'Do you manage other ad platforms too?', a: 'Our core focus is Facebook and Instagram (Meta) ads. For some clients we also manage Google Ads as a complement, discussed during onboarding.' },
  { q: 'What industries do you work with?', a: 'E-commerce, local service businesses, online courses and coaching, SaaS, and lead generation businesses. During the application we\'ll confirm if your niche is a good fit.' },
  { q: 'How do I get started?', a: 'Click "Apply to Work With Us" and complete our short application. We review every application and reach out within 1–2 business days if it\'s a mutual fit.' },
];

/* ── Component ── */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = React.useState(null);

  return (
    <div style={s.page}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes floatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        .float-a { animation: floatA 4s ease-in-out infinite; }
        .float-b { animation: floatB 3.5s ease-in-out infinite 0.8s; }
        .service-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); border-color: var(--gray-300) !important; }
        .btn-primary:hover { background: #111 !important; transform: translateY(-1px); }
        .btn-secondary:hover { color: var(--black) !important; }
        .cta-band-btn:hover { opacity: 0.85; }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-visual { display: none; }
          .services-grid { grid-template-columns: 1fr 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .process-layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .hero-stats { flex-wrap: wrap; gap: 20px !important; }
        }
      `}</style>

      <Navbar />

      {/* ── Hero ── */}
      <section>
        <div style={s.hero} className="hero-grid">
          <div>
            {/* <div style={s.heroBadge}>
              <span style={s.heroDot} />
              Accepting new clients — limited spots
            </div> */}
            <h1 style={s.heroHeadline}>
              Facebook Ads That<br />
              <em style={s.heroEm}>Actually</em> Convert
            </h1>
            <p style={s.heroSub}>
              We manage Facebook ad campaigns for growth-focused businesses ready to turn ad spend into predictable, scalable revenue.
            </p>
            <div style={s.heroActions}>
              <Link to="/apply" style={s.btnPrimary} className="btn-primary">
                Apply to Work With Us
                <span style={{ fontSize: '16px' }}>→</span>
              </Link>
              <a href="#results" style={s.btnSecondary} className="btn-secondary">
                See our results
                <span style={{ fontSize: '12px' }}>↓</span>
              </a>
            </div>
            <div style={s.heroStats} className="hero-stats">
              {[
                { num: '$12M+', label: 'Ad spend managed' },
                { num: '4.2×', label: 'Avg. client ROAS' },
                { num: '60+', label: 'Clients served' },
              ].map(stat => (
                <div key={stat.label} style={s.statItem}>
                  <span style={s.statNum}>{stat.num}</span>
                  <span style={s.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard visual */}
          <div style={s.heroVisual} className="hero-visual">
            <div style={s.dashCard}>
              <div style={s.dashHeader}>
                <div>
                  <div style={s.dashTitle}>Campaign Performance</div>
                  <div style={{ fontSize: '11px', color: 'var(--gray-400)', marginTop: '2px' }}>Last 30 days</div>
                </div>
                <div style={s.dashBadgeGreen}>↑ 34% vs prior</div>
              </div>
              <div style={s.dashMetrics}>
                {[
                  { label: 'Revenue', val: '$48,290', change: '+$12,400' },
                  { label: 'ROAS', val: '4.8×', change: '+0.7×' },
                  { label: 'Leads', val: '1,284', change: '+312' },
                  { label: 'CPL', val: '$8.90', change: '-$2.40' },
                ].map(m => (
                  <div key={m.label} style={s.dashMetric}>
                    <div style={s.dashMetricLabel}>{m.label}</div>
                    <div style={s.dashMetricVal}>{m.val}</div>
                    <div style={s.dashMetricChange}>{m.change}</div>
                  </div>
                ))}
              </div>
              <div style={s.barChart}>
                {[
                  { label: 'Mon', pct: 62, val: '$6.2k' },
                  { label: 'Tue', pct: 78, val: '$7.8k' },
                  { label: 'Wed', pct: 55, val: '$5.5k' },
                  { label: 'Thu', pct: 90, val: '$9.0k' },
                  { label: 'Fri', pct: 100, val: '$10k' },
                  { label: 'Sat', pct: 72, val: '$7.2k' },
                  { label: 'Sun', pct: 68, val: '$6.8k' },
                ].map(b => (
                  <div key={b.label} style={s.barRow}>
                    <span style={s.barLabel}>{b.label}</span>
                    <div style={s.barTrack}>
                      <div style={{ ...s.barFill, width: `${b.pct}%` }} />
                    </div>
                    <span style={s.barVal}>{b.val}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating cards */}
            <div style={s.floatCard1} className="float-a">
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🎯</div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>CTR</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--black)' }}>3.82%</div>
              </div>
            </div>
            <div style={s.floatCard2} className="float-b">
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#ebf0ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>📈</div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>New leads today</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--success)' }}>+47 leads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Logos ── */}
      <div style={s.logosSection}>
        <div style={s.logosInner}>
          <span style={s.logosLabel}>Trusted by</span>
          {['BrightCart', 'LaunchPad Co.', 'NovaBrand', 'PeakLocal', 'SkylightMD', 'CoreSell'].map(name => (
            <span key={name} style={s.logoItem}>{name}</span>
          ))}
        </div>
      </div>

      {/* ── Services ── */}
      <section style={{ ...s.section, paddingTop: '80px' }}>
        <div style={s.sectionTag}>What We Do</div>
        <h2 style={s.sectionTitle}>Everything your Facebook<br />ads need to perform</h2>
        <p style={s.sectionSub}>From strategy through to scaling, we handle the entire ad management process so you can focus on fulfillment.</p>
        <div style={s.servicesGrid} className="services-grid">
          {SERVICES.map(sv => (
            <div key={sv.title} style={s.serviceCard} className="service-card">
              <div style={{ ...s.serviceIcon, background: sv.bg }}>{sv.icon}</div>
              <h3 style={s.serviceTitle}>{sv.title}</h3>
              <p style={s.serviceDesc}>{sv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Process + Results ── */}
      <section style={{ ...s.section, background: 'var(--gray-50)', maxWidth: '100%', padding: '80px 2rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={s.processLayout} className="process-layout">
            <div>
              <div style={s.sectionTag}>How It Works</div>
              <h2 style={{ ...s.sectionTitle, marginBottom: '40px' }}>A clear process from day one</h2>
              <div style={s.processSteps}>
                {PROCESS.map((step, i) => (
                  <div key={step.num} style={s.processStep}>
                    {i < PROCESS.length - 1 && <div style={s.processLine} />}
                    <div style={{ ...s.processNum, ...(i === 0 ? s.processNumActive : {}) }}>{step.num}</div>
                    <div style={s.processContent}>
                      <div style={s.processTitle}>{step.title}</div>
                      <div style={s.processDesc}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div id="results">
              <div style={s.sectionTag}>Client Results</div>
              <h2 style={{ ...s.sectionTitle, marginBottom: '24px' }}>Real businesses, real numbers</h2>
              <div style={s.resultsCard}>
                {RESULTS.map((r, i) => (
                  <div key={r.business} style={{ ...s.resultItem, ...(i === RESULTS.length - 1 ? { borderBottom: 'none', paddingBottom: 0 } : {}) }}>
                    <div>
                      <div style={s.resultLabel}>{r.label}</div>
                      <div style={s.resultBusiness}>{r.business}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={s.resultNum}>{r.stat}</div>
                      <div style={s.resultSub}>{r.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={s.section}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={s.sectionTag}>Testimonials</div>
          <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Clients who've grown with us</h2>
        </div>
        <div style={s.testimonialsGrid} className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={s.testimonialCard}>
              <div style={s.stars}>★★★★★</div>
              <p style={s.testimonialText}>"{t.text}"</p>
              <div style={s.testimonialAuthor}>
                <div style={{ ...s.avatar, background: t.bg, color: t.color }}>{t.initials}</div>
                <div>
                  <div style={s.authorName}>{t.name}</div>
                  <div style={s.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ ...s.section, background: 'var(--gray-50)', maxWidth: '100%', padding: '80px 2rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={s.sectionTag}>FAQ</div>
            <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Common questions</h2>
          </div>
          <div style={s.faqList}>
            {FAQS.map((faq, i) => (
              <div key={i} style={s.faqItem}>
                <button style={s.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span style={{ fontSize: '18px', color: 'var(--gray-400)', marginLeft: '12px', transition: 'transform 0.2s', transform: openFaq === i ? 'rotate(45deg)' : 'none', display: 'inline-block' }}>+</span>
                </button>
                {openFaq === i && <p style={s.faqA}>{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Band ── */}
      <div style={s.ctaBand}>
        <div style={s.ctaBandInner}>
          <h2 style={s.ctaBandTitle}>Ready to stop guessing and start growing?</h2>
          <p style={s.ctaBandSub}>We only take on clients we're confident we can help. Apply today and we'll tell you honestly if it's a fit.</p>
          <Link to="/apply" style={s.ctaBandBtn} className="cta-band-btn">
            Apply to Work With Us
          </Link>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer style={s.footer}>
        <div style={s.footerInner}>
          <span style={s.footerLogo}>AdVantage Media</span>
          <span style={s.footerCopy}>© {new Date().getFullYear()} AdVantage Media. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
