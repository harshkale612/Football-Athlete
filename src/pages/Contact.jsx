import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Button from '../components/UI/Button';

const initial = {
  name: '',
  email: '',
  message: '',
  role: 'club',
  website: '' // honeypot
};

function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      next.email = 'Enter a valid email.';
    }
    if (!form.message.trim()) next.message = 'Please include a short message.';
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.website) return; // honeypot
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted(true);
    setForm(initial);
  };

  return (
    <main className="pb-14 pt-8" id="contact-section">
      <Helmet>
        <title>Contact & Representation | Football Portfolio</title>
        <meta
          name="description"
          content="Contact representation for scouting, contracts, sponsorships, and media."
        />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <section className="app-container max-w-4xl">
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Contact & Representation
          </h1>
          <p className="max-w-2xl text-sm text-text-muted">
            For clubs, agencies, and brands. For newsletter signup, include &ldquo;Newsletter&rdquo;
            in your subject line.
          </p>
        </header>

        <div className="mt-8 grid gap-10 md:grid-cols-[3fr,2fr]">
          <form
            onSubmit={onSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-border/60 bg-bg-elevated/90 p-5 shadow-soft-lg"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-[0.22em] text-text-muted"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
                className="mt-1 w-full rounded-xl border border-border/60 bg-bg-soft px-3 py-2 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-[0.22em] text-text-muted"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                className="mt-1 w-full rounded-xl border border-border/60 bg-bg-soft px-3 py-2 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                You are contacting as
              </legend>
              <div className="flex flex-wrap gap-3 text-xs">
                {[
                  { value: 'club', label: 'Club / Sporting Director' },
                  { value: 'agent', label: 'Agent / Agency' },
                  { value: 'brand', label: 'Brand / Sponsor' },
                  { value: 'media', label: 'Media / Press' }
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border/60 bg-bg-soft px-3 py-1.5 text-text-muted hover:text-text"
                  >
                    <input
                      type="radio"
                      name="role"
                      value={opt.value}
                      checked={form.role === opt.value}
                      onChange={onChange}
                      className="h-3 w-3 accent-accent"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-semibold uppercase tracking-[0.22em] text-text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                className="mt-1 w-full rounded-xl border border-border/60 bg-bg-soft px-3 py-2 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                value={form.website}
                onChange={onChange}
                tabIndex={-1}
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button type="submit">Send Message</Button>
              {submitted && (
                <p className="text-xs text-accent" role="status" aria-live="polite">
                  Message sent. The team will reply soon.
                </p>
              )}
            </div>
          </form>

          <aside className="space-y-5 text-sm text-text-muted">
            <div className="rounded-2xl border border-border/60 bg-bg-elevated/90 p-4 shadow-soft-lg">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                Representation
              </h2>
              <p className="mt-2 text-sm text-text">
                For transfers, contracts, and trials, contact Alejandro&apos;s agent:
              </p>
              <ul className="mt-2 space-y-1 text-xs">
                <li>
                  <span className="font-semibold text-text">Agent:</span> Lucia Ramos
                </li>
                <li>
                  <span className="font-semibold text-text">Email:</span>{' '}
                  <a
                    href="mailto:agent@silva10football.com"
                    className="underline decoration-accent/70 decoration-2 underline-offset-4 hover:text-accent"
                  >
                    agent@silva10football.com
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-text">Phone:</span> +34 600 123 456
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border/60 bg-bg-elevated/90 p-4 shadow-soft-lg">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                CV & Data Pack
              </h2>
              <p className="mt-2 text-xs">
                Download a scouting-ready PDF with stats, physical data, and career notes.
              </p>
              <div className="mt-3">
                <Button
                  as="a"
                  href="/assets/alejandro-silva-cv.pdf"
                  variant="ghost"
                  download
                >
                  Download CV (PDF)
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Contact;
