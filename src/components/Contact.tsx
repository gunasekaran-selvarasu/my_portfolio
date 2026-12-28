'use client';

import { useState, useRef, lazy, Suspense } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github, Send, Copy, Check, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import type ReCAPTCHAType from 'react-google-recaptcha';
import SectionHeading from './SectionHeading';

// Lazy load ReCAPTCHA component only on interaction
const LazyReCAPTCHA = lazy(() => import('react-google-recaptcha'));

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [showRecaptcha, setShowRecaptcha] = useState(false);

  const recaptchaRef = useRef<ReCAPTCHAType>(null);

  const siteKey =
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
    (typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_RECAPTCHA_SITE_KEY : undefined);
  const isRecaptchaConfigured = Boolean(siteKey && siteKey !== 'dummy_site_key');

  const activateFormInteraction = () => {
    if (!showRecaptcha && isRecaptchaConfigured) {
      setShowRecaptcha(true);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('sguna0100@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    activateFormInteraction();
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    if (isRecaptchaConfigured && !recaptchaToken) {
      console.warn('Please complete the reCAPTCHA security check.');
      return;
    }

    setFormState('sending');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || (typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_EMAILJS_SERVICE_ID : undefined);
    const templateAdminId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN || (typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_EMAILJS_TEMPLATE_ADMIN : undefined);
    const templateCustomerId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CUSTOMER || (typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_EMAILJS_TEMPLATE_CUSTOMER : undefined);
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || (typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_EMAILJS_PUBLIC_KEY : undefined);

    if (!serviceId || !templateAdminId || !templateCustomerId || !publicKey) {
      console.error('EmailJS configuration variables are missing. Please verify your .env file or Cloudflare Pages environment variables.');
      setFormState('error');
      setTimeout(() => setFormState('idle'), 4000);
      return;
    }

    const templateParams: Record<string, any> = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };
    if (recaptchaToken) {
      templateParams['g-recaptcha-response'] = recaptchaToken;
    }

    try {
      // Dynamic import to avoid loading EmailJS script upfront
      const emailjs = await import('@emailjs/browser');

      await Promise.all([
        emailjs.default.send(serviceId, templateAdminId, templateParams, publicKey),
        emailjs.default.send(serviceId, templateCustomerId, templateParams, publicKey)
      ]);

      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();

      setTimeout(() => setFormState('idle'), 4000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setFormState('error');
      setTimeout(() => setFormState('idle'), 4000);
    }
  };

  const fieldClass = 'field';

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28" aria-label="Contact and Inquiries">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading label="Contact" title="Let's work" accent="together">
          Tell me about your web application, API or cloud project.
        </SectionHeading>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct info (5 of 12) */}
          <div data-reveal="left" className="space-y-6 lg:col-span-5">
            <h3 className="text-xl font-bold text-ink">Contact details</h3>

            {/* Copyable Email Card */}
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Click to copy email address sguna0100@gmail.com"
              className="surface group flex w-full cursor-pointer items-center gap-4 p-5 text-left transition-colors hover:border-link"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl brand-gradient text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-ink-soft">Email</span>
                <span className="block truncate font-bold text-ink">sguna0100@gmail.com</span>
              </span>
              <span className="shrink-0 text-ink-soft" aria-hidden="true">
                {copied
                  ? <Check data-testid="email-copied" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  : <Copy className="h-4 w-4" aria-hidden="true" />}
              </span>
            </button>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/918973221644?text=Hi%20Gunasekaran,%20I'd%20love%20to%20connect!"
              target="_blank"
              rel="noopener noreferrer"
              className="surface group flex items-center gap-4 p-5 transition-colors hover:border-link"
              aria-label="Chat with Gunasekaran on WhatsApp (opens in new tab)"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl brand-gradient text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-ink-soft">WhatsApp</span>
                <span className="block font-bold text-ink">+91 89732 21644</span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
            </a>

            {/* Location Card */}
            <div className="surface flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl brand-gradient text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-sm text-ink-soft">Location</span>
                <span className="block font-bold text-ink">Chennai, Tamil Nadu, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://linkedin.com/in/gunasekaran-selvarasu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary w-full text-ink"
                aria-label="View Gunasekaran's LinkedIn Profile (opens in new tab)"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/gunasekaran-selvarasu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary w-full text-ink"
                aria-label="View Gunasekaran's GitHub Profile (opens in new tab)"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact form (7 of 12) */}
          <div data-reveal="right" className="lg:col-span-7">
            <div className="surface p-6 sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-ink">Send a message</h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                onFocusCapture={activateFormInteraction}
                onClick={activateFormInteraction}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-ink">
                      Full name <span className="text-rose-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      aria-required="true"
                      value={formData.name}
                      onFocus={activateFormInteraction}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-ink">
                      Email address <span className="text-rose-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      aria-required="true"
                      value={formData.email}
                      onFocus={activateFormInteraction}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-medium text-ink">
                    Message <span className="text-rose-600" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    aria-required="true"
                    rows={5}
                    value={formData.message}
                    onFocus={activateFormInteraction}
                    onChange={handleInputChange}
                    placeholder="Describe your project, timeline, and requirements..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                {/* Google reCAPTCHA: On-Demand Lazy Interaction */}
                {isRecaptchaConfigured && (
                  <div className="flex min-h-[78px] justify-center pt-2 sm:justify-start">
                    {showRecaptcha ? (
                      <Suspense
                        fallback={
                          <div className="flex h-[78px] w-[304px] items-center justify-center rounded-xl border border-line bg-well text-sm text-ink-soft animate-pulse">
                            Loading verification...
                          </div>
                        }
                      >
                        <LazyReCAPTCHA
                          ref={recaptchaRef}
                          sitekey={siteKey as string}
                          onChange={(token) => setRecaptchaToken(token)}
                          onExpired={() => setRecaptchaToken(null)}
                          onErrored={() => {
                            console.error(
                              'Google reCAPTCHA failed to load. Please ensure your domain is whitelisted in Google reCAPTCHA console (https://www.google.com/recaptcha/admin).'
                            );
                          }}
                          theme={document.documentElement.classList.contains('dark') ? 'dark' : 'light'}
                        />
                      </Suspense>
                    ) : (
                      <button
                        type="button"
                        onClick={activateFormInteraction}
                        className="group flex h-[78px] w-full max-w-[304px] cursor-pointer items-center gap-3 rounded-xl border border-line bg-well px-4 py-3 text-left transition-colors hover:border-link"
                        aria-label="Click to activate reCAPTCHA security verification"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg brand-gradient text-white">
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">Security verification</span>
                          <span className="block text-sm text-ink-soft">Click to load reCAPTCHA</span>
                        </span>
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState !== 'idle' || (isRecaptchaConfigured && !recaptchaToken)}
                  aria-label="Send contact form message"
                  className={
                    formState === 'success'
                      ? 'btn w-full bg-emerald-700 text-white'
                      : formState === 'error'
                        ? 'btn w-full bg-rose-700 text-white'
                        : 'btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60'
                  }
                >
                  {formState === 'idle' && (
                    <>
                      <span>Send message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                  {formState === 'sending' && (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  )}
                  {formState === 'success' && (
                    <>
                      <Check className="h-4 w-4 text-white" aria-hidden="true" />
                      <span>Message sent</span>
                    </>
                  )}
                  {formState === 'error' && (
                    <span>Message not sent</span>
                  )}
                </button>
              </form>

              <AnimatePresence>
                {formState === 'success' && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 rounded-xl border border-emerald-600 bg-well p-3 text-center text-sm text-ink"
                  >
                    Thank you. I will reply as soon as I can.
                  </motion.div>
                )}
                {formState === 'error' && (
                  <motion.div
                    role="alert"
                    aria-live="assertive"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 rounded-xl border border-rose-600 bg-well p-3 text-center text-sm text-ink"
                  >
                    Your message was not sent. Check your connection and try again, or email me at sguna0100@gmail.com.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
