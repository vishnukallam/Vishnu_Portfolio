import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Contact.css';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please write a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedMailto) setSubmittedMailto(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const body = [
      `Hi Vishnu,`,
      ``,
      values.message.trim(),
      ``,
      `---`,
      `From: ${values.name.trim()} (${values.email.trim()})`,
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Meaningful Together."
          subtitle="Open to entry-level Data Analyst, Python Developer, and AI/ML opportunities. Reach out directly or send a message below."
          shape="heart"
          hoverShape="clover4"
          accentRole="secondary"
          titleId="contact-heading"
        />

        <div className="contact__grid">
          {/* Direct Contact Channels */}
          <motion.div
            className="contact__info"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="m3-card contact__channels-card">
              <div className="contact__decor" aria-hidden="true">
                <MorphingShape
                  shape="sunny"
                  hoverShape="cookie12"
                  size={54}
                  fill="var(--accent-container)"
                />
              </div>

              <h3 className="contact__card-title">Direct Channels</h3>
              <p className="contact__card-sub">
                Feel free to call, email, or connect on LinkedIn and GitHub.
              </p>

              <ul className="contact__channel-list">
                <li>
                  <a href={PROFILE.phoneHref} className="contact__channel-link">
                    <span className="contact__channel-icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="contact__channel-label">Phone</span>
                      <span className="contact__channel-val">{PROFILE.phone}</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a href={PROFILE.emailHref} className="contact__channel-link">
                    <span className="contact__channel-icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="contact__channel-label">Email</span>
                      <span className="contact__channel-val">{PROFILE.email}</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__channel-link"
                  >
                    <span className="contact__channel-icon" aria-hidden="true">
                      <LinkedInIcon size={18} />
                    </span>
                    <div>
                      <span className="contact__channel-label">LinkedIn</span>
                      <span className="contact__channel-val">linkedin.com/in/vishnukallam</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__channel-link"
                  >
                    <span className="contact__channel-icon" aria-hidden="true">
                      <GitHubIcon size={18} />
                    </span>
                    <div>
                      <span className="contact__channel-label">GitHub</span>
                      <span className="contact__channel-val">github.com/vishnukallam</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Interactive Message Form with mailto fallback */}
          <motion.div
            className="m3-card contact__form-card"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact__card-title">Send a Message</h3>
            <p className="contact__card-sub">
              Submitting opens your default email client pre-filled with your message to{' '}
              <strong>{PROFILE.email}</strong>.
            </p>

            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="contact__error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="contact__error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Opportunity / Collaboration / Inquiry"
                  className={`contact__input ${errors.subject ? 'contact__input--error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="contact__error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  className={`contact__input contact__textarea ${
                    errors.message ? 'contact__input--error' : ''
                  }`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="contact__error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="contact__submit-row">
                <button type="submit" className="btn btn-primary contact__submit-btn">
                  <Send size={16} aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>

              {submittedMailto && (
                <div className="contact__feedback" role="status" aria-live="polite">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Email draft prepared! If your mail app didn&apos;t open automatically,{' '}
                    <a href={submittedMailto}>click here to open it</a> or write directly to{' '}
                    <a href={PROFILE.emailHref}>{PROFILE.email}</a>.
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
