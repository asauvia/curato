import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const ROLES = ['Brand / Vendor', 'Reseller Partner', 'Platform Operator', 'Developer'];

export default function ContactSection() {
  const [role, setRole] = useState(ROLES[0]);
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-b border-[#dcdbd6] bg-[#f1f0ed] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#dcdbd6] bg-[#fafaf9] p-6 sm:p-10">
          <div className="max-w-xl">
            <div className="font-mono text-xs uppercase tracking-wider text-[#5c534d]">
              Get Started with Curato
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0c0806]">
              Ready to launch your commerce network?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5c534d]">
              Request onboarding access for Curato by ASAUViA or reach our engineering team directly
              at{' '}
              <a
                href="mailto:support@asauvia.com"
                className="font-medium text-[#0c0806] underline underline-offset-4"
              >
                support@asauvia.com
              </a>
              .
            </p>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-8 border border-[#2c965d] bg-[#f1f0ed] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2c965d]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-semibold text-[#0c0806]">
                    Request received for {role}
                  </h3>
                  <p className="mt-1 text-sm text-[#5c534d]">
                    We&apos;ve logged <span className="font-mono text-[#0c0806]">{email}</span>. Our
                    team at ASAUViA will follow up with your environment details shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                      setNotes('');
                    }}
                    className="mt-4 border border-[#dcdbd6] bg-[#fafaf9] px-3 py-1.5 text-xs font-medium text-[#0c0806] hover:border-[#0c0806]"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
                  I am joining as
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ROLES.map((item) => {
                    const active = item === role;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRole(item)}
                        className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#0c0806] bg-[#0c0806] text-[#fafaf9]'
                            : 'border-[#dcdbd6] bg-[#fafaf9] text-[#0c0806] hover:bg-[#f1f0ed]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#5c534d]"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full border border-[#dcdbd6] bg-[#fafaf9] px-3.5 py-2.5 text-sm text-[#0c0806] placeholder:text-[#5c534d]/60 focus:border-[#0c0806] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#5c534d]"
                  >
                    Project Scope (Optional)
                  </label>
                  <input
                    id="contact-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Storefront, reseller network, etc."
                    className="mt-1.5 w-full border border-[#dcdbd6] bg-[#fafaf9] px-3.5 py-2.5 text-sm text-[#0c0806] placeholder:text-[#5c534d]/60 focus:border-[#0c0806] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#b42318]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 border border-[#0c0806] bg-[#0c0806] px-6 py-3 text-sm font-medium text-[#fafaf9] transition-colors hover:bg-[#231b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0806]"
              >
                Request Platform Access
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
