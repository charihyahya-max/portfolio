import { useRef, useState } from 'react';
import Section from './Section.jsx';
import { profile } from '../data/profile.js';

const FORM_ID = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
// Default: FormSubmit (no account, one activation click). Formspree is used if an ID is set.
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : `https://formsubmit.co/ajax/${profile.email}`;
const empty = { name: '', email: '', company: '', subject: '', message: '', _honey: '' };

function validate(v) {
  const bad = [];
  if (v.name.trim().length < 2) bad.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) bad.push('email');
  if (v.subject.trim().length < 3) bad.push('subject');
  if (v.message.trim().length < 10) bad.push('message');
  return bad;
}

export default function Contact({ t }) {
  const c = t.contact;
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [status, setStatus] = useState('idle');
  const busy = useRef(false); // blocks double submissions before React re-renders

  async function submit(e) {
    e.preventDefault();
    if (busy.current) return;
    const bad = validate(values);
    setErrors(bad);
    if (bad.length) { e.target.elements[bad[0]].focus(); return; }
    if (values._honey) return; // only bots fill the hidden field

    busy.current = true;
    setStatus('sending');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Portfolio — ${values.subject}`, _template: 'table', _captcha: 'false' }),
        signal: abort.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // FormSubmit answers 200 even when it refuses, so the body must confirm delivery.
      if (!FORM_ID && String((await res.json()).success) !== 'true') throw new Error('not accepted');
      setStatus('success');
      setValues(empty);
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  }

  const field = (name, props = {}) => {
    const invalid = errors.includes(name);
    const Tag = props.rows ? 'textarea' : 'input';
    return (
      <div className={`field ${props.rows ? 'wide' : ''}`}>
        <label htmlFor={name}>{c[name]}</label>
        <Tag id={name} name={name} placeholder={c.placeholders[name]} value={values[name]} maxLength={props.rows ? 3000 : 150}
          aria-invalid={invalid} aria-describedby={invalid ? `${name}-error` : undefined}
          onChange={(e) => { setValues({ ...values, [name]: e.target.value }); if (status !== 'sending') setStatus('idle'); }}
          {...props} />
        {invalid && <p className="error" id={`${name}-error`}>{c.errors[name]}</p>}
      </div>
    );
  };

  const mail = <a href={`mailto:${profile.email}`}>{profile.email}</a>;

  return (
    <Section id="contact" {...c}>
      <div className="contact">
        <div>
          <p className="intro">{c.lead}</p>
          <ul className="info">
            <li><span aria-hidden="true">@</span><div><small>Email</small>{mail}</div></li>
            <li><span aria-hidden="true">☎</span><div><small>{c.phone}</small><a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a></div></li>
            <li><span aria-hidden="true">⌖</span><div><small>{c.location}</small>{c.place}</div></li>
          </ul>
        </div>
        <form className="form" onSubmit={submit} noValidate>
          {field('name', { autoComplete: 'name' })}
          {field('email', { type: 'email', autoComplete: 'email' })}
          {field('company', { autoComplete: 'organization' })}
          {field('subject')}
          {field('message', { rows: 6 })}
          <input className="hp" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true"
            value={values._honey} onChange={(e) => setValues({ ...values, _honey: e.target.value })} />
          <button className="btn primary wide" disabled={status === 'sending'}>{status === 'sending' ? c.sending : `${c.send} →`}</button>
          <div className="wide" role="status" aria-live="polite">
            {status === 'success' && <p className="notice ok">{c.success}</p>}
            {status === 'error' && <p className="notice ko">{c.error} {mail}</p>}
          </div>
        </form>
      </div>
    </Section>
  );
}
