import { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { buildWhatsAppUrl, isValidEthiopianPhone } from '../utils/boldfixLogic.ts';
import { getWpHeaders, resolveApiUrl } from '../utils/wpRuntime.ts';

export function ContactPage() {
  const { siteData, language, t } = useApp();
  const { business } = siteData;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const displayAddress =
    language === 'am'
      ? 'ወሰን መንገድ፣ ላምበረት፣ አዲስ አበባ 1000፣ ኢትዮጵያ (2RFF+VF)'
      : business.officeAddress;
  const displayHours =
    language === 'am'
      ? 'ሰኞ – ቅዳሜ · ከጠዋቱ 2:30 – ከሰዓት 11:30 (የኢትዮጵያ ሰዓት አቆጣጠር) / 8:30 AM – 5:30 PM EAT'
      : business.workingHours;

  const displaySubject = subject ?? t.contactPage.defaultTopic;

  const whatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    templatePrefix: business.whatsappDefaultMessage,
  });

  const fallbackWhatsappHref = buildWhatsAppUrl(business.whatsappNumber, {
    customerName: name.trim() || undefined,
    serviceSummary: message.trim()
      ? `${displaySubject}: ${message.trim().slice(0, 300)}`
      : displaySubject,
    templatePrefix: business.whatsappDefaultMessage,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError(t.contactPage.nameErr);
      return;
    }
    if (!isValidEthiopianPhone(phone)) {
      setError(t.contactPage.phoneErr);
      return;
    }
    if (message.trim().length < 5) {
      setError(t.contactPage.msgErr);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(resolveApiUrl('/api/contact'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getWpHeaders(),
        },
        body: JSON.stringify({ name, phone, email, subject: displaySubject, message, website }),
      });
      const rawText = await res.text();
      let json: { error?: string; contact?: { id?: number | string } } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        // Non-JSON response on static hosting
      }
      if (!res.ok || !json.contact?.id) {
        setError(
          json.error ||
            (res.status === 404 || res.status === 405 ? t.contactPage.netErr : t.contactPage.sendErr),
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setError(t.contactPage.netErr);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">
          {t.contactPage.eyebrow}
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] text-[#0F1B2D]">
          {t.contactPage.title}
        </h1>
        <p className="text-base text-[#0F1B2D]/75">{t.contactPage.sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-[#0B1F3A] text-[#F9F7F2] p-7 space-y-5">
            <h2 className="font-serif text-2xl">{t.contactPage.directChannels}</h2>
            <div className="space-y-4 text-sm text-[#F9F7F2]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5820D] mt-1 shrink-0" aria-hidden="true" />
                <span>{displayAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F5820D] shrink-0" aria-hidden="true" />
                <span>{business.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F5820D] shrink-0" aria-hidden="true" />
                <span>{business.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F5820D] mt-1 shrink-0" aria-hidden="true" />
                <span>{displayHours}</span>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#F9F7F2] text-[#0B1F3A] hover:bg-[#EAE3D5] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contactPage.whatsappBtn}</span>
                </a>
              )}
              {business.googleBusinessProfileUrl && (
                <a
                  href={business.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-[#F9F7F2]/25 text-[#F9F7F2] hover:bg-white/10 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#F5820D]" aria-hidden="true" />
                  <span>{t.contactPage.gbpBtn}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-8 space-y-4">
              <CheckCircle2 className="w-8 h-8 text-[#0B1F3A]" aria-hidden="true" />
              <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.contactPage.sentTitle}</h2>
              <p className="text-sm text-[#0F1B2D]/75">{t.contactPage.sentBody(name)}</p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                {t.contactPage.sendAnother}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-7 sm:p-8 space-y-5"
            >
              <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.contactPage.formTitle}</h2>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm text-red-900 space-y-3"
                >
                  <p>{error}</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {fallbackWhatsappHref && (
                      <a
                        href={fallbackWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.contactPage.whatsappBtn}</span>
                      </a>
                    )}
                    <a
                      href={`tel:${business.whatsappNumber}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#0B1F3A]/25 text-[#0B1F3A] text-xs font-semibold hover:bg-[#F9F7F2]"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{business.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5">
                    {t.contactPage.fullNameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Abebe Kebede"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold mb-1.5">
                    {t.contactPage.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 123 4567"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5">
                    {t.contactPage.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold mb-1.5">
                    {t.contactPage.topicLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={displaySubject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5">
                  {t.contactPage.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactPage.messagePlaceholder}
                  className="w-full p-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>

              {/* Hidden honeypot field for automated bot detection */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B] disabled:opacity-60 transition-colors"
              >
                {submitting ? t.contactPage.sending : t.contactPage.sendBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
