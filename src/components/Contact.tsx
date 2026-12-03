import React, {useEffect, useState} from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';

interface ContactProps {
  prefilledSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honey: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honey: '',
};

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

function buildMailtoUrl(data: Pick<FormState, 'name' | 'email' | 'subject' | 'message'>): string {
  const subject = data.subject.trim() || 'Portfolio Inquiry';
  const bodyLines = [
    'Hi Manisha,',
    '',
    data.message.trim() || 'I would love to connect regarding a project or opportunity.',
    '',
    `From: ${data.name.trim() || 'Visitor'}`,
    data.email.trim() ? `Reply-to: ${data.email.trim()}` : '',
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join('\n')
  )}`;
}

function buildWhatsAppUrl(data: Pick<FormState, 'name' | 'email' | 'subject' | 'message'>): string {
  const parts = [
    'Hi Manisha, I reached out via your portfolio.',
    data.name.trim() ? `Name: ${data.name.trim()}` : '',
    data.email.trim() ? `Email: ${data.email.trim()}` : '',
    data.subject.trim() ? `Subject: ${data.subject.trim()}` : '',
    data.message.trim() ? `Message: ${data.message.trim()}` : '',
  ].filter(Boolean);

  return `${PROFILE.socials.whatsapp}?text=${encodeURIComponent(parts.join('\n'))}`;
}

async function deliverViaFormSubmit(payload: FormState): Promise<{
  delivered: boolean;
  needsActivation?: boolean;
  message?: string;
}> {
  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      _replyto: payload.email.trim(),
      _subject: `[Portfolio] ${payload.subject.trim()} — from ${payload.name.trim()}`,
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      _template: 'table',
      _captcha: 'false',
      _url: typeof window !== 'undefined' ? window.location.href : '',
      _honey: payload.honey,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };

  const rawMsg = (data.message || '').toLowerCase();
  const isSuccess = data.success === true || data.success === 'true';
  const mentionsActivation = rawMsg.includes('activat');

  if (mentionsActivation) {
    return {
      delivered: false,
      needsActivation: true,
      message: data.message,
    };
  }

  if (!response.ok || !isSuccess) {
    throw new Error(data.message || 'Direct email forwarding failed.');
  }

  return {
    delivered: true,
    message: data.message,
  };
}

export const Contact: React.FC<ContactProps> = ({prefilledSubject}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [lastSubmitted, setLastSubmitted] = useState<FormState | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'activation' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({...prev, subject: prefilledSubject}));
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    const submittedPayload = {...form};

    if (submittedPayload.honey.trim().length > 0) {
      setStatus('success');
      setFeedback(`Your message has been sent directly to ${PROFILE.email}.`);
      setForm(INITIAL_FORM);
      return;
    }

    let serverValidated = false;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: submittedPayload.name,
          email: submittedPayload.email,
          subject: submittedPayload.subject,
          message: submittedPayload.message,
          _honey: submittedPayload.honey,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok && response.status === 400) {
        setStatus('error');
        setFeedback(data.error || 'Please check your name, email, subject, and message.');
        return;
      }

      if (response.ok && data.delivered) {
        setLastSubmitted(submittedPayload);
        setStatus('success');
        setFeedback(
          data.message ||
            `Your message has been sent directly to ${PROFILE.email}. Thank you for reaching out!`
        );
        setForm(INITIAL_FORM);
        return;
      }

      serverValidated = response.ok;
    } catch {
      serverValidated = false;
    }

    // Fallback to direct FormSubmit delivery to purimanisha941@gmail.com when no server SMTP/API key is configured
    try {
      const formSubmitResult = await deliverViaFormSubmit(submittedPayload);
      setLastSubmitted(submittedPayload);

      if (formSubmitResult.needsActivation) {
        setStatus('activation');
        setFeedback(
          `One-time email activation sent to ${PROFILE.email}. Please open your Gmail inbox and click "Activate Form" once — after that, every visitor message will arrive directly in your inbox.`
        );
        return;
      }

      if (formSubmitResult.delivered) {
        setStatus('success');
        setFeedback(
          `Your message has been delivered directly to ${PROFILE.email}. Thank you for reaching out!`
        );
        setForm(INITIAL_FORM);
        return;
      }
    } catch {
      // Handled below
    }

    setLastSubmitted(submittedPayload);
    setStatus('error');
    setFeedback(
      serverValidated
        ? `Could not reach the email relay from this browser. Use "Send via Email App" or "Send via WhatsApp" below to send your message right away.`
        : `Unable to send automatically right now. Please click "Send via Email App" or "Send via WhatsApp" below to send your message directly.`
    );
  };

  const activeMailtoHref = buildMailtoUrl(lastSubmitted ?? form);
  const activeWhatsappHref = buildWhatsAppUrl(lastSubmitted ?? form);
  const draftMailtoHref = buildMailtoUrl(form);
  const draftWhatsappHref = buildWhatsAppUrl(form);

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F8F8F5] dark:bg-[#0B0F19] border-t border-[#171717]/8 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14"
        >
          {/* Left Column: Intro, Direct Email/WhatsApp & LinkedIn/GitHub */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-wide text-[#6E56CF] dark:text-purple-400 mb-3">
                08. Get In Touch
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-white leading-tight"
                style={{textWrap: 'balance'}}
              >
                Have an Idea? Let&apos;s Build Something.
              </h2>
              <p className="text-base text-[#545454] dark:text-slate-300 mt-4 leading-relaxed">
                Send a message directly to{' '}
                <span className="font-medium text-[#171717] dark:text-white">{PROFILE.email}</span>{' '}
                using the form, reach out on WhatsApp, or connect via LinkedIn and GitHub.
              </p>

              <div className="mt-8 space-y-3">
                <div className="rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/65 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 hover:border-purple-500/40 transition-colors p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#666666] dark:text-slate-400">Direct Email</p>
                    <a
                      href={PROFILE.socials.email}
                      className="text-sm font-semibold text-[#171717] dark:text-white hover:text-[#6E56CF] dark:hover:text-purple-300 transition-colors truncate block mt-0.5"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="px-3 py-2 rounded-lg border border-[#171717]/12 dark:border-slate-700 bg-[#F8F8F5] dark:bg-slate-800 text-xs font-medium text-[#171717] dark:text-slate-200 hover:border-purple-400/60 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#6E56CF] dark:text-purple-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/65 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 hover:border-purple-500/40 transition-colors p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#666666] dark:text-slate-400">WhatsApp</p>
                    <a
                      href={PROFILE.socials.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#171717] dark:text-white hover:text-[#6E56CF] dark:hover:text-purple-300 transition-colors truncate block mt-0.5 tabular-nums"
                    >
                      +977 {PROFILE.whatsapp}
                    </a>
                  </div>
                  <a
                    href={PROFILE.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg border border-[#171717]/12 dark:border-slate-700 bg-[#F8F8F5] dark:bg-slate-800 text-xs font-medium text-[#171717] dark:text-slate-200 hover:border-purple-400/60 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#6E56CF] dark:text-purple-400" />
                    Chat
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links: LinkedIn & GitHub highlighted */}
            <div className="mt-10 pt-8 border-t border-[#171717]/10 dark:border-slate-800">
              <p className="text-xs font-mono tracking-wide text-[#666666] dark:text-slate-400 mb-4">
                Connect on Social &amp; Code
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#F0F0ED] dark:bg-slate-900/65 border border-[#171717]/10 dark:border-slate-700/60 text-sm font-semibold text-[#171717] dark:text-white hover:border-purple-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#6E56CF] dark:text-purple-400" />
                    LinkedIn
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#666666] dark:text-slate-400" />
                </a>

                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#F0F0ED] dark:bg-slate-900/65 border border-[#171717]/10 dark:border-slate-700/60 text-sm font-semibold text-[#171717] dark:text-white hover:border-pink-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#6E56CF] dark:text-pink-400" />
                    GitHub
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#666666] dark:text-slate-400" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F0F0ED] dark:bg-slate-900/65 border border-[#171717]/10 dark:border-slate-700/60 text-xs font-medium text-[#171717] dark:text-slate-200 hover:border-purple-400 transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Facebook
                </a>
                <a
                  href={PROFILE.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F0F0ED] dark:bg-slate-900/65 border border-[#171717]/10 dark:border-slate-700/60 text-xs font-medium text-[#171717] dark:text-slate-200 hover:border-purple-400 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={PROFILE.socials.email}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F0F0ED] dark:bg-slate-900/65 border border-[#171717]/10 dark:border-slate-700/60 text-xs font-medium text-[#171717] dark:text-slate-200 hover:border-purple-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#F0F0ED] dark:bg-slate-900/65 dark:backdrop-blur-xl border border-[#171717]/10 dark:border-slate-700/60 p-6 sm:p-8 lg:p-10 space-y-5"
            >
              {/* Hidden anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Leave this field blank</label>
                <input
                  id="contact-company"
                  name="_honey"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honey}
                  onChange={(e) => setForm((prev) => ({...prev, honey: e.target.value}))}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#171717]/8 dark:border-slate-800/80">
                <span className="text-xs font-mono text-[#666666] dark:text-slate-400">
                  Direct Inbox Delivery · {PROFILE.email}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#171717] dark:text-slate-200 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[#F8F8F5] dark:bg-slate-950/80 border border-[#171717]/12 dark:border-slate-700/80 text-[#171717] dark:text-white placeholder:text-[#777777] dark:placeholder:text-slate-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#171717] dark:text-slate-200 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[#F8F8F5] dark:bg-slate-950/80 border border-[#171717]/12 dark:border-slate-700/80 text-[#171717] dark:text-white placeholder:text-[#777777] dark:placeholder:text-slate-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#171717] dark:text-slate-200 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({...prev, subject: e.target.value}))}
                  placeholder="Collaboration, service inquiry, or hello"
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#F8F8F5] dark:bg-slate-950/80 border border-[#171717]/12 dark:border-slate-700/80 text-[#171717] dark:text-white placeholder:text-[#777777] dark:placeholder:text-slate-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#171717] dark:text-slate-200 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                  placeholder="Share a bit about what you're working on or how we might connect..."
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#F8F8F5] dark:bg-slate-950/80 border border-[#171717]/12 dark:border-slate-700/80 text-[#171717] dark:text-white placeholder:text-[#777777] dark:placeholder:text-slate-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-colors resize-y"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-500/12 border border-emerald-500/35 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-[#171717] dark:text-white">
                      {feedback}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={activeWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-purple-400/40 text-[#171717] dark:text-purple-200 hover:bg-purple-500/15"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Also Follow Up on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {status === 'activation' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-purple-500/15 border border-purple-400/40 space-y-3"
                >
                  <p className="text-sm font-medium text-[#171717] dark:text-white">{feedback}</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={activeMailtoHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send via Email App Now
                    </a>
                    <a
                      href={activeWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-purple-400/40 text-[#171717] dark:text-purple-200 hover:bg-purple-500/15"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 space-y-3"
                >
                  <p className="text-sm text-red-700 dark:text-red-300">{feedback}</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={activeMailtoHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send via Email App
                    </a>
                    <a
                      href={activeWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-red-400/40 text-red-700 dark:text-red-200 hover:bg-red-500/10"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg shadow-purple-500/20 disabled:opacity-60 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                <a
                  href={draftMailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:border-purple-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#6E56CF] dark:text-purple-400" />
                  Open Email App
                </a>

                <a
                  href={draftWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-full border border-[#171717]/15 dark:border-slate-700 text-[#171717] dark:text-slate-200 hover:border-pink-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#6E56CF] dark:text-pink-400" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
