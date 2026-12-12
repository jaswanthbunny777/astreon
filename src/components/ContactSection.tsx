import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ContactSectionProps {
  prefilledMessage?: string;
  onClearPrefill?: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledMessage,
  onClearPrefill,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const lastSubmissionHashRef = useRef<string>('');
  const isSubmittingRef = useRef<boolean>(false);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({
        ...prev,
        subject: prev.subject || 'Private Boutique Reservation & Piece Inquiry',
        message: prefilledMessage,
      }));
      onClearPrefill?.();
    }
  }, [prefilledMessage, onClearPrefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || cleanDigits.length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please provide an inquiry subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const submissionHash = JSON.stringify({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (submissionHash === lastSubmissionHashRef.current) {
      setStatus('error');
      setFeedbackMsg(
        'This exact inquiry has already been submitted. Modify your message to send another request.'
      );
      return;
    }

    const accessKey = SITE_CONFIG.getWeb3FormsAccessKey();
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error');
      setFeedbackMsg(
        'Web3Forms access key is not configured. Set VITE_WEB3FORMS_ACCESS_KEY in your environment before submitting.'
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setFeedbackMsg('');

    try {
      const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: 'ASTREON Private Concierge',
          subject: `[ASTREON Inquiry] ${form.subject.trim()}`,
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your inquiry right now.');
      }

      lastSubmissionHashRef.current = submissionHash;
      setStatus('success');
      setFeedbackMsg(
        'Your private inquiry has been received by ASTREON. Our concierge will respond shortly.'
      );
      setForm({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedbackMsg(
        err instanceof Error
          ? err.message
          : 'Network error while sending your message. Please try again or contact us via WhatsApp.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-backdrop-scrim mx-auto max-w-3xl rounded-3xl px-4 py-6 text-center sm:px-8"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0a0a0f]/85 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#F6E2A2] shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Private Concierge</span>
        </div>
        <h2 className="font-editorial text-3xl font-semibold text-gold-metallic text-gold-outlined sm:text-5xl">
          Connect With Our Atelier
        </h2>
        <p className="text-light-outlined mt-3 text-sm leading-relaxed text-[#FFF7E8] sm:text-base">
          Schedule a bespoke diamond consultation, request bridal suite styling, or inquire about
          any creation in the ASTREON vault.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Concierge Channels */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="luxury-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              Direct Maison Channels
            </p>
            <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#F8F3EA]">
              {SITE_CONFIG.conciergeName}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#D8DDE6]/65">
              Client Relations & Bespoke Desk
            </p>

            <div className="mt-7 space-y-4">
              <a
                href={`mailto:${SITE_CONFIG.businessEmail}`}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/55">
                    Business Email
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#F6E2A2]">
                    {SITE_CONFIG.businessEmail}
                  </span>
                </div>
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/55">
                    Telephone Concierge
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#F6E2A2]">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/55">
                    WhatsApp Atelier
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#F6E2A2]">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/55">
                    Boutique Address
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#E8D5B5]/85">
                    {SITE_CONFIG.businessAddress}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/55">
                    Appointment Hours
                  </span>
                  <span className="mt-0.5 block text-xs text-[#E8D5B5]/85">
                    {SITE_CONFIG.atelierHours}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Web3Forms Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="luxury-glass rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D5B5]"
                >
                  Full Name *
                </label>
                <input
                  id="contact-fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border bg-[#060609]/85 px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/35 outline-none transition-colors ${
                    errors.fullName
                      ? 'border-rose-400/80 focus:border-rose-400'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D5B5]"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full rounded-xl border bg-[#060609]/85 px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/35 outline-none transition-colors ${
                    errors.email
                      ? 'border-rose-400/80 focus:border-rose-400'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D5B5]"
                >
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+91 9XXXXXXXXX"
                  className={`w-full rounded-xl border bg-[#060609]/85 px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/35 outline-none transition-colors ${
                    errors.phone
                      ? 'border-rose-400/80 focus:border-rose-400'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D5B5]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Bridal Consultation / Solitaire Inquiry"
                  className={`w-full rounded-xl border bg-[#060609]/85 px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/35 outline-none transition-colors ${
                    errors.subject
                      ? 'border-rose-400/80 focus:border-rose-400'
                      : 'border-white/15 focus:border-[#D4AF37]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D5B5]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Share details about the piece, bespoke sizing, or preferred appointment date..."
                className={`w-full resize-y rounded-xl border bg-[#060609]/85 px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/35 outline-none transition-colors ${
                  errors.message
                    ? 'border-rose-400/80 focus:border-rose-400'
                    : 'border-white/15 focus:border-[#D4AF37]'
                }`}
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-xs text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              whileHover={{ scale: status === 'submitting' ? 1 : 1.01 }}
              whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#B88B28] via-[#F2D98D] to-[#C89B34] px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#050507] shadow-[0_12px_32px_rgba(212,175,55,0.3)] transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Private Inquiry</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
