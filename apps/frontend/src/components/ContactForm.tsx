'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { submitContactForm, type ContactField } from '../app/actions/contact';
import type { Locale } from '../lib/i18n';

const copy: Record<Locale, {
  name: string;
  namePlaceholder: string;
  email: string;
  subject: string;
  subjectPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  spamLabel: string;
  sending: string;
  send: string;
  idle: string;
  success: string;
  failed: string;
  failedToSend: string;
}> = {
  en: {
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    subject: 'Subject',
    subjectPlaceholder: 'How can we help?',
    message: 'Message',
    messagePlaceholder: 'Tell us more about your needs...',
    spamLabel: 'Leave this field empty',
    sending: 'Sending...',
    send: 'Send Message',
    idle: 'We’ll reply by email as soon as we can',
    success: 'Message sent! We’ll get back to you shortly.',
    failed: 'Failed to send',
    failedToSend: 'Failed to send message',
  },
  zh: {
    name: '姓名',
    namePlaceholder: '您的姓名',
    email: '电子邮箱',
    subject: '主题',
    subjectPlaceholder: '我们能帮您什么？',
    message: '留言',
    messagePlaceholder: '请详细说明您的需求……',
    spamLabel: '请留空此字段',
    sending: '发送中…',
    send: '发送留言',
    idle: '我们会尽快通过邮件回复您',
    success: '留言已发送！我们会尽快与您联系。',
    failed: '发送失败',
    failedToSend: '留言发送失败',
  },
  fr: {
    name: 'Nom',
    namePlaceholder: 'Votre nom',
    email: 'Courriel',
    subject: 'Objet',
    subjectPlaceholder: 'Comment pouvons-nous vous aider?',
    message: 'Message',
    messagePlaceholder: 'Parlez-nous de vos besoins…',
    spamLabel: 'Laissez ce champ vide',
    sending: 'Envoi en cours…',
    send: 'Envoyer le message',
    idle: 'Nous vous répondrons par courriel dès que possible',
    success: 'Message envoyé! Nous vous répondrons sous peu.',
    failed: 'Échec de l’envoi',
    failedToSend: 'Le message n’a pas pu être envoyé',
  },
};

type Status =
  | { state: 'idle' }
  | { state: 'success' }
  | { state: 'error'; message: string; field: ContactField | null };

// Same treatment for every field; the invalid one gets a red border and points at the error.
// Light: white fields on the white panel. Dark: a deeper fill than the panel keeps the placeholder
// above 4.5:1 and apart from typed (white) text.
const field = (invalid: boolean) =>
  `w-full px-4 py-3 bg-white dark:bg-primary-900/30 border rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500/40 dark:focus:ring-white/60 transition-[border-color,box-shadow] ${
    invalid ? 'border-red-500 dark:border-red-300' : 'border-slate-300 dark:border-white/25'
  }`;

export const ContactForm = ({ locale }: { locale: Locale }) => {
  const t = copy[locale];
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const errorField = status.state === 'error' ? status.field : null;
  const invalid = (name: ContactField) => errorField === name;
  // The invalid field is described by the error, so a screen reader reads why when it gets focus
  const a11y = (name: ContactField) =>
    invalid(name) ? { 'aria-invalid': true, 'aria-describedby': 'contact-error' } : {};

  // Move focus to the field the server rejected
  useEffect(() => {
    if (!errorField) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${errorField}"]`)?.focus();
  }, [errorField, status]);

  // Editing the rejected field clears its error
  const clearIfInvalid = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (errorField && name === errorField) setStatus({ state: 'idle' });
  };

  return (
    <div data-reveal style={{ transitionDelay: '0.2s' }}>
      <form
        ref={formRef}
        onInput={clearIfInvalid}
        onSubmit={async (e) => {
          e.preventDefault();
          if (isSubmitting) return;
          const form = e.currentTarget;
          const formData = new FormData(form);
          setIsSubmitting(true);
          try {
            const result = await submitContactForm(formData, locale);
            if (result.success) {
              setStatus({ state: 'success' });
              form.reset();
            } else {
              // What they typed stays in the form, so they only fix what's wrong
              setStatus({ state: 'error', message: result.error || t.failed, field: result.field ?? null });
            }
          } catch {
            setStatus({ state: 'error', message: t.failedToSend, field: null });
          } finally {
            setIsSubmitting(false);
          }
        }}
        className="space-y-5 bg-white dark:bg-white/10 p-6 rounded-xl border border-slate-200 dark:border-white/20"
      >
        {/* Spam trap: hidden from people and screen readers, but bots fill it in */}
        <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact_hp">{t.spamLabel}</label>
          <input type="text" id="contact_hp" name="contact_hp" tabIndex={-1} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-primary-100 mb-2">
            {t.name}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            className={field(invalid('name'))}
            placeholder={t.namePlaceholder}
            required
            minLength={2}
            maxLength={100}
            {...a11y('name')}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-primary-100 mb-2">
            {t.email}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            className={field(invalid('email'))}
            placeholder="your@email.com"
            required
            maxLength={254}
            {...a11y('email')}
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-primary-100 mb-2">
            {t.subject}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className={field(invalid('subject'))}
            placeholder={t.subjectPlaceholder}
            required
            minLength={3}
            maxLength={200}
            {...a11y('subject')}
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-primary-100 mb-2">
            {t.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={`${field(invalid('message'))} resize-none`}
            placeholder={t.messagePlaceholder}
            required
            minLength={10}
            maxLength={5000}
            {...a11y('message')}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white dark:bg-white dark:hover:bg-primary-50 dark:text-primary-700 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300 dark:focus-visible:ring-white/50"
          >
            {isSubmitting ? t.sending : t.send}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Errors interrupt (alert); the idle hint and success are announced politely */}
        {status.state === 'error' ? (
          <p
            id="contact-error"
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 dark:border-red-300/50 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-800 dark:text-red-100"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span className="break-words min-w-0">{status.message}</span>
          </p>
        ) : (
          <div role="status" aria-live="polite" className="text-center text-sm min-h-[20px]">
            {status.state === 'idle' && <p className="text-slate-700 dark:text-primary-100">{t.idle}</p>}
            {status.state === 'success' && (
              <p className="inline-flex items-center gap-2 text-green-700 dark:text-green-200">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {t.success}
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  );
};
