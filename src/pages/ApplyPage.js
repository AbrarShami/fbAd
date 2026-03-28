import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

/* ─── StaticForms config ─── */
// Replace YOUR_ACCESS_KEY with your key from https://www.staticforms.xyz
const STATICFORMS_ACCESS_KEY = 'sf_4d7f160bcd3144f5ef0fd0a0';
// Replace with your receiving email
const YOUR_EMAIL = 'abrar.shami@hotmail.com';

/* ─── Qualifying questions data ─── */
const STEPS = [
  {
    id: 'basics',
    heading: 'Tell us about you',
    subheading: 'Start with the basics so we know who we\'re speaking with.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Smith' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'jane@yourbusiness.com' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '+1 (555) 000-0000' },
      { name: 'businessName', label: 'Business / Company Name', type: 'text', required: true, placeholder: 'Acme Co.' },
      { name: 'website', label: 'Website URL', type: 'url', required: true, placeholder: 'https://yourbusiness.com' },
    ],
  },
  {
    id: 'business',
    heading: 'About your business',
    subheading: 'Help us understand what you sell and who you sell it to.',
    fields: [
      {
        name: 'businessType',
        label: 'What type of business do you run?',
        type: 'select',
        required: true,
        options: ['E-commerce / Product', 'Local Service Business', 'Online Course / Coaching', 'SaaS / Software', 'Lead Generation', 'Other'],
      },
      {
        name: 'productService',
        label: 'What is your primary product or service?',
        type: 'textarea',
        required: true,
        placeholder: 'Describe what you offer and who your ideal customer is...',
      },
      {
        name: 'averageOrderValue',
        label: 'What is your average order / transaction value?',
        type: 'select',
        required: true,
        options: ['Under $50', '$50 – $200', '$200 – $500', '$500 – $1,000', '$1,000 – $5,000', 'Over $5,000'],
      },
      {
        name: 'monthlyRevenue',
        label: 'What is your current monthly revenue (approximately)?',
        type: 'select',
        required: true,
        options: ['Pre-revenue / Just starting', 'Under $5,000/mo', '$5k – $20k/mo', '$20k – $50k/mo', '$50k – $150k/mo', 'Over $150k/mo'],
      },
    ],
  },
  {
    id: 'ads',
    heading: 'Your Facebook ads history',
    subheading: 'We need to understand your current ad situation.',
    fields: [
      {
        name: 'currentlyRunningAds',
        label: 'Are you currently running Facebook / Instagram ads?',
        type: 'radio',
        required: true,
        options: ['Yes, actively running', 'I have in the past but not now', 'No, never run Facebook ads'],
      },
      {
        name: 'monthlyAdBudget',
        label: 'How much are you willing to invest monthly in Facebook ad spend?',
        type: 'select',
        required: true,
        options: ['Under $1,000/mo', '$1,000 – $3,000/mo', '$3,000 – $7,500/mo', '$7,500 – $15,000/mo', '$15,000 – $30,000/mo', 'Over $30,000/mo'],
      },
      {
        name: 'currentRoas',
        label: 'If running ads, what is your current ROAS (Return on Ad Spend)?',
        type: 'select',
        required: false,
        options: ['N/A — not running ads', 'Negative / losing money', 'Break even (~1×)', '1× – 2×', '2× – 4×', 'Over 4×', 'Not sure'],
      },
      {
        name: 'biggestChallenge',
        label: 'What is your biggest challenge with Facebook ads right now?',
        type: 'textarea',
        required: true,
        placeholder: 'E.g. poor targeting, low ROAS, can\'t scale, creatives not working...',
      },
    ],
  },
  {
    id: 'fit',
    heading: 'One last thing',
    subheading: 'A few final questions to ensure we can genuinely help you.',
    fields: [
      {
        name: 'goal90Days',
        label: 'What is your primary goal in the next 90 days?',
        type: 'textarea',
        required: true,
        placeholder: 'E.g. hit $50k/mo revenue, generate 100 qualified leads/month, scale to $10k/day...',
      },
      {
        name: 'decisionMaker',
        label: 'Are you the primary decision maker for marketing spend?',
        type: 'radio',
        required: true,
        options: ['Yes, I make the final call', 'No, I need to consult someone else', 'There are multiple decision makers'],
      },
      {
        name: 'timeline',
        label: 'When are you looking to get started?',
        type: 'select',
        required: true,
        options: ['Immediately (within 1 week)', 'Within 2–4 weeks', 'Within the next 1–2 months', 'I\'m just exploring for now'],
      },
      {
        name: 'heardAboutUs',
        label: 'How did you hear about AdVantage Media?',
        type: 'select',
        required: false,
        options: ['Facebook / Instagram', 'Google Search', 'Referral from a colleague', 'Podcast or YouTube', 'LinkedIn', 'Other'],
      },
      {
        name: 'additionalInfo',
        label: 'Anything else you\'d like us to know?',
        type: 'textarea',
        required: false,
        placeholder: 'Optional — share any context that would help us prepare for your call...',
      },
    ],
  },
];

/* ─── Styles ─── */
const s = {
  page: { minHeight: '100vh', background: 'var(--gray-50)', paddingBottom: '80px' },
  header: {
    paddingTop: '108px',
    paddingBottom: '48px',
    paddingLeft: '2rem',
    paddingRight: '2rem',
    background: 'var(--white)',
    borderBottom: '1px solid var(--gray-200)',
    textAlign: 'center',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--gray-400)',
    textDecoration: 'none',
    marginBottom: '24px',
    transition: 'color 0.2s',
  },
  headerTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(26px, 4vw, 40px)',
    letterSpacing: '-1px',
    color: 'var(--black)',
    lineHeight: '1.15',
    marginBottom: '10px',
  },
  headerSub: {
    fontSize: '15px',
    color: 'var(--gray-600)',
    lineHeight: '1.6',
    maxWidth: '520px',
    margin: '0 auto',
  },

  /* Progress */
  progress: {
    maxWidth: '680px',
    margin: '36px auto 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0',
    padding: '0 2rem',
  },
  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    flex: 1,
  },
  progressDot: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '2px solid var(--gray-200)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: '600',
    color: 'var(--gray-400)',
    background: 'var(--white)',
    transition: 'all 0.25s',
    position: 'relative',
    zIndex: 1,
  },
  progressDotActive: {
    borderColor: 'var(--accent)',
    color: 'var(--accent)',
    background: 'var(--accent-light)',
  },
  progressDotDone: {
    borderColor: 'var(--success)',
    background: 'var(--success)',
    color: 'white',
  },
  progressLabel: {
    fontSize: '10px',
    color: 'var(--gray-400)',
    textAlign: 'center',
    lineHeight: '1.2',
  },
  progressLabelActive: { color: 'var(--accent)', fontWeight: '500' },
  progressConnector: {
    height: '2px',
    background: 'var(--gray-200)',
    flex: 1,
    marginBottom: '20px',
    transition: 'background 0.25s',
  },
  progressConnectorDone: { background: 'var(--success)' },

  /* Form card */
  formWrap: {
    maxWidth: '680px',
    margin: '0 auto',
    padding: '0 2rem',
    paddingTop: '36px',
  },
  formCard: {
    background: 'var(--white)',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-xl)',
    padding: 'clamp(28px, 5vw, 48px)',
    boxShadow: 'var(--shadow-sm)',
  },
  stepTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    color: 'var(--black)',
    letterSpacing: '-0.5px',
    marginBottom: '6px',
  },
  stepSub: {
    fontSize: '14px',
    color: 'var(--gray-600)',
    marginBottom: '28px',
    lineHeight: '1.5',
  },
  fieldGroup: { marginBottom: '20px' },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--gray-800)',
    marginBottom: '7px',
  },
  required: { color: 'var(--accent)', marginLeft: '2px' },
  input: {
    width: '100%',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-md)',
    padding: '11px 14px',
    fontSize: '14px',
    color: 'var(--black)',
    background: 'var(--white)',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    appearance: 'none',
  },
  textarea: {
    width: '100%',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-md)',
    padding: '11px 14px',
    fontSize: '14px',
    color: 'var(--black)',
    background: 'var(--white)',
    outline: 'none',
    resize: 'vertical',
    minHeight: '100px',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'var(--font-body)',
  },
  radioGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '11px 14px',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: '14px',
    color: 'var(--gray-800)',
    transition: 'border-color 0.2s, background 0.2s',
  },

  /* Buttons */
  btnRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '32px',
    gap: '12px',
  },
  btnBack: {
    background: 'none',
    border: '1px solid var(--gray-200)',
    borderRadius: 'var(--radius-md)',
    padding: '12px 22px',
    fontSize: '14px',
    color: 'var(--gray-600)',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
  },
  btnNext: {
    background: 'var(--black)',
    color: 'white',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '12px 28px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background 0.2s, opacity 0.2s',
    marginLeft: 'auto',
  },
  errorMsg: {
    background: 'var(--danger-bg)',
    border: '1px solid rgba(185,28,28,0.2)',
    borderRadius: 'var(--radius-md)',
    padding: '12px 16px',
    fontSize: '13px',
    color: 'var(--danger)',
    marginBottom: '16px',
  },

  /* Guarantee strip */
  guarantee: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '16px',
    fontSize: '12px',
    color: 'var(--gray-400)',
  },
};

function FieldInput({ field, value, onChange, error }) {
  const inputStyle = {
    ...s.input,
    ...(error ? { borderColor: 'var(--danger)' } : {}),
  };
  const focusHandlers = {
    onFocus: e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(26,86,219,0.08)'; },
    onBlur: e => { e.target.style.borderColor = error ? 'var(--danger)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; },
  };

  if (field.type === 'select') {
    return (
      <select style={{ ...inputStyle, background: 'white url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\'><path d=\'M0 0l5 6 5-6z\' fill=\'%23888\'/></svg>") no-repeat right 14px center', paddingRight: '36px', cursor: 'pointer' }} value={value} onChange={e => onChange(e.target.value)} {...focusHandlers}>
        <option value="">Select an option...</option>
        {field.options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  }
  if (field.type === 'textarea') {
    return <textarea style={{ ...s.textarea, ...(error ? { borderColor: 'var(--danger)' } : {}) }} value={value} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} {...focusHandlers} />;
  }
  if (field.type === 'radio') {
    return (
      <div style={s.radioGroup}>
        {field.options.map(opt => (
          <label key={opt} style={{ ...s.radioLabel, ...(value === opt ? { borderColor: 'var(--accent)', background: 'var(--accent-light)', color: 'var(--accent)' } : {}) }}>
            <input type="radio" name={field.name} value={opt} checked={value === opt} onChange={() => onChange(opt)} style={{ accentColor: 'var(--accent)' }} />
            {opt}
          </label>
        ))}
      </div>
    );
  }
  return <input type={field.type} style={inputStyle} value={value} onChange={e => onChange(e.target.value)} placeholder={field.placeholder} {...focusHandlers} />;
}

export default function ApplyPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const currentStep = STEPS[step];
  const isLastStep = step === STEPS.length - 1;

  function updateField(name, value) {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const newErrors = {};
    currentStep.fields.forEach(field => {
      if (field.required && !formData[field.name]?.trim?.() && !formData[field.name]) {
        newErrors[field.name] = 'This field is required.';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (!validate()) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev + 1);
  }

  function handleBack() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(prev => prev - 1);
  }

  async function handleSubmit() {
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError('');

    // Build a readable message body from all answers
    const messageLines = STEPS.flatMap(stepDef =>
      stepDef.fields.map(field => {
        const val = formData[field.name] || '(not answered)';
        return `${field.label}\n${val}`;
      })
    );
    const messageBody = messageLines.join('\n\n');

    const payload = {
      accessKey: STATICFORMS_ACCESS_KEY,
      email: YOUR_EMAIL,
      subject: `New Application from AdVantage Media — ${formData.fullName || 'Applicant'} (${formData.businessName || ''})`,
      name: formData.fullName || 'Applicant',
      replyTo: formData.email || '',
      message: messageBody,
      // honeypot
      honeypot: '',
    };

    try {
      const res = await fetch('https://api.staticforms.xyz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        navigate('/thank-you');
      } else {
        setSubmitError(data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const stepLabels = ['Basics', 'Business', 'Ads', 'Final'];

  return (
    <div style={s.page}>
      <style>{`
        .btn-next:hover { background: #222 !important; }
        .btn-back:hover { border-color: var(--gray-400) !important; }
        .back-link:hover { color: var(--gray-600) !important; }
        input[type=radio] { width:14px; height:14px; flex-shrink:0; }
        select option { background: white; color: var(--black); }
      `}</style>

      <Navbar />

      {/* Header */}
      <div style={s.header}>
        <Link to="/" style={s.backLink} className="back-link">← Back to AdVantage Media</Link>
        <h1 style={s.headerTitle}>Apply to Work With Us</h1>
        <p style={s.headerSub}>Answer honestly — we use your answers to determine if we're a strong mutual fit before getting on a call.</p>

        {/* Progress bar */}
        <div style={s.progress}>
          {STEPS.map((st, i) => (
            <React.Fragment key={st.id}>
              <div style={s.progressStep}>
                <div style={{ ...s.progressDot, ...(i < step ? s.progressDotDone : i === step ? s.progressDotActive : {}) }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ ...s.progressLabel, ...(i === step ? s.progressLabelActive : {}) }}>
                  {stepLabels[i]}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ ...s.progressConnector, ...(i < step ? s.progressConnectorDone : {}) }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Form */}
      <div style={s.formWrap}>
        <div style={s.formCard}>
          <h2 style={s.stepTitle}>{currentStep.heading}</h2>
          <p style={s.stepSub}>{currentStep.subheading}</p>

          {currentStep.fields.map(field => (
            <div key={field.name} style={s.fieldGroup}>
              <label style={s.label}>
                {field.label}
                {field.required && <span style={s.required}>*</span>}
              </label>
              <FieldInput
                field={field}
                value={formData[field.name] || ''}
                onChange={val => updateField(field.name, val)}
                error={errors[field.name]}
              />
              {errors[field.name] && (
                <div style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '5px' }}>{errors[field.name]}</div>
              )}
            </div>
          ))}

          {submitError && <div style={s.errorMsg}>{submitError}</div>}

          <div style={s.btnRow}>
            {step > 0 ? (
              <button style={s.btnBack} onClick={handleBack} className="btn-back">← Back</button>
            ) : <div />}
            <button
              style={{ ...s.btnNext, ...(submitting ? { opacity: 0.6 } : {}) }}
              onClick={isLastStep ? handleSubmit : handleNext}
              disabled={submitting}
              className="btn-next"
            >
              {submitting ? 'Submitting...' : isLastStep ? 'Submit Application →' : `Next: ${stepLabels[step + 1]} →`}
            </button>
          </div>
        </div>

        <div style={s.guarantee}>
          <span>🔒</span>
          Your information is kept private. We review every application within 1–2 business days.
        </div>
      </div>
    </div>
  );
}
