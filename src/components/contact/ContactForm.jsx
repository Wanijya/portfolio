import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '../ui/Button';
import { site } from '../../config/site';
import styles from './ContactForm.module.css';

const FIELDS = [
  { id: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
];

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const onSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const botcheck = data.get('botcheck');
    if (botcheck) {
      return;
    }

    const endpoint = site.contactEndpoint;
    if (!endpoint) {
      setStatus('error');
      return;
    }

    data.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    data.append('subject', `New Portfolio Contact — ${data.get('name')}`);

    setStatus('loading');
    try {
      const res = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: data,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || 'Request failed');
      }

      setStatus('success');
      form.reset();
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      {FIELDS.map((f) => (
        <div key={f.id} className={styles.field}>
          <input id={f.id} name={f.id} type={f.type} autoComplete={f.autoComplete} placeholder=" " required maxLength={f.id === 'email' ? 254 : 100} className={styles.input} />
          <label htmlFor={f.id} className={styles.label}>{f.label}</label>
          <span className={styles.underline} />
        </div>
      ))}
      <div className={styles.field}>
        <textarea id="message" name="message" rows={4} placeholder=" " required maxLength={2000} className={styles.input} />
        <label htmlFor="message" className={styles.label}>Tell me about your project</label>
        <span className={styles.underline} />
      </div>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="botcheck"> Leave this field empty </label>
        <input id="botcheck" name="botcheck" type="text" tabIndex="-1" autoComplete="off" />
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Send message'}
        </Button>
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.p key="ok" className={styles.ok} role="status" aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              Thanks! I&apos;ll get back to you within 48 hours.
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p key="err" className={styles.err} role="alert" aria-live="assertive" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              Something went wrong. Email me directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
