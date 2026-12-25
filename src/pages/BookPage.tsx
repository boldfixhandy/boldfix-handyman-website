import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ImagePlus,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import {
  buildWhatsAppUrl,
  validateBookingStep1,
  validateBookingStep2,
} from '../utils/boldfixLogic.ts';
import { getWpHeaders, resolveApiUrl } from '../utils/wpRuntime.ts';
import { AppLink } from '../components/AppLink.tsx';

interface SelectedServiceItem {
  categorySlug: string;
  categoryTitle: string;
  problem: string;
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Unable to read file'));
    reader.readAsDataURL(file);
  });
}

export function BookPage() {
  const { navigate, siteData, bookingPrefill, clearBookingPrefill, authUser, language, t, amLocale } =
    useApp();
  const { serviceAreas, membershipPlans, business } = siteData;

  const [step, setStep] = useState(1);
  const [customerName, setCustomerName] = useState(authUser?.displayName || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(authUser?.email || '');
  const [city, setCity] = useState(serviceAreas[0]?.city || 'Addis Ababa');
  const [neighborhood, setNeighborhood] = useState(
    serviceAreas[0]?.neighborhoods[0]?.name || 'Bole',
  );
  const [propertyType, setPropertyType] = useState('Apartment');
  const [propertySize, setPropertySize] = useState('');
  const [addressInstructions, setAddressInstructions] = useState('');

  const [selectedServices, setSelectedServices] = useState<SelectedServiceItem[]>([]);
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Standard');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8:30 AM – 12:00 PM)');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const [serviceType, setServiceType] = useState<
    'individual' | 'assessment' | 'membership' | 'project'
  >('assessment');
  const [selectedPlanName, setSelectedPlanName] = useState(
    membershipPlans[1]?.name || 'Complete Home Care',
  );

  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');

  useEffect(() => {
    if (!bookingPrefill) return;
    if (bookingPrefill.city) setCity(bookingPrefill.city);
    if (bookingPrefill.neighborhood) setNeighborhood(bookingPrefill.neighborhood);
    if (bookingPrefill.serviceType) setServiceType(bookingPrefill.serviceType);
    if (bookingPrefill.planName) setSelectedPlanName(bookingPrefill.planName);
    if (bookingPrefill.serviceSlug) {
      const found = SERVICE_CATEGORIES.find((s) => s.slug === bookingPrefill.serviceSlug);
      if (found) {
        setSelectedServices((prev) =>
          prev.some((p) => p.categorySlug === found.slug)
            ? prev
            : [...prev, { categorySlug: found.slug, categoryTitle: found.title, problem: '' }],
        );
      }
    }
    clearBookingPrefill();
  }, [bookingPrefill, clearBookingPrefill]);

  const activeCityObj = useMemo(
    () => serviceAreas.find((c) => c.city === city) || serviceAreas[0],
    [serviceAreas, city],
  );

  const getCategoryDisplayTitle = (slug: string, fallback: string) => {
    if (language !== 'am') return fallback;
    return SERVICE_CATEGORIES.find((c) => c.slug === slug)?.amharicTitle || fallback;
  };

  const getPlanDisplayName = (canonicalName: string) => {
    if (language !== 'am' || !amLocale) return canonicalName;
    const found = membershipPlans.find((p) => p.name === canonicalName);
    return found ? amLocale.plansAm[found.id]?.name || canonicalName : canonicalName;
  };

  const toggleService = (slug: string, title: string) => {
    setSelectedServices((prev) => {
      if (prev.some((s) => s.categorySlug === slug)) {
        return prev.filter((s) => s.categorySlug !== slug);
      }
      return [...prev, { categorySlug: slug, categoryTitle: title, problem: '' }];
    });
    setErrors((prev) => ({ ...prev, selectedServices: '' }));
  };

  const updateServiceProblem = (slug: string, problem: string) => {
    setSelectedServices((prev) =>
      prev.map((s) => (s.categorySlug === slug ? { ...s, problem } : s)),
    );
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, Math.max(0, 4 - photos.length));
    if (files.length === 0) return;
    try {
      const encoded = await Promise.all(files.map(compressImageFile));
      setPhotos((prev) => [...prev, ...encoded].slice(0, 4));
    } catch {
      setSubmitError(t.bookPage.photoErr);
    }
    e.target.value = '';
  };

  const handleNext = () => {
    if (step === 1) {
      const step1Errs = validateBookingStep1(
        {
          customerName,
          phone,
          email,
          city,
          neighborhood,
          propertyType,
        },
        language,
      );
      setErrors(step1Errs);
      if (Object.keys(step1Errs).length > 0) return;
    }
    if (step === 2) {
      const step2Errs = validateBookingStep2(
        {
          selectedServices,
          description,
        },
        language,
      );
      setErrors(step2Errs);
      if (Object.keys(step2Errs).length > 0) return;
    }
    setErrors({});
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    setSubmitError('');
    setSubmitting(true);
    try {
      const payload = {
        customerName,
        phone,
        email,
        city,
        neighborhood,
        propertyType,
        propertySize,
        addressInstructions,
        serviceType,
        selectedServices,
        description:
          serviceType === 'membership'
            ? `[Membership Plan Interest: ${selectedPlanName}] ${description}`
            : description,
        priority,
        preferredDate,
        preferredTime,
        notes,
        photos,
        website,
      };

      const externalBookingUrl = (import.meta.env.VITE_BOOKING_API_URL || '').trim();
      let res: Response;
      if (externalBookingUrl) {
        res = await fetch(externalBookingUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
      } else if (authUser) {
        const { authFetch } = await import('../lib/firebase.ts');
        res = await authFetch('/api/enquiries', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch(resolveApiUrl('/api/enquiries'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...getWpHeaders(),
          },
          body: JSON.stringify(payload),
        });
      }

      const rawText = await res.text();
      let json: {
        enquiry?: { referenceCode?: string };
        error?: string;
        fields?: Record<string, string>;
      } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        // Non-JSON response (e.g. static hosting without /api backend)
      }
      if (!res.ok || !json.enquiry?.referenceCode) {
        if (json.fields) setErrors(json.fields);
        setSubmitError(
          json.error ||
            (res.status === 404 || res.status === 405
              ? t.bookPage.netErr
              : t.bookPage.submitErrFallback),
        );
        return;
      }
      setSubmittedRef(json.enquiry.referenceCode);
      setStep(5);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(t.bookPage.netErr);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(business.whatsappNumber, {
    referenceCode: submittedRef,
    customerName,
    neighborhood,
    serviceSummary: selectedServices.map((s) => s.categoryTitle).join(', '),
    templatePrefix: business.whatsappDefaultMessage,
  });

  const selectedServiceTypeLabel =
    t.bookPage.serviceTypes.find((s) => s.id === serviceType)?.title || serviceType;

  return (
    <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-10 lg:py-16 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#B45309]">{t.bookPage.eyebrow}</p>
        <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#0F1B2D]">
          {t.bookPage.title}
        </h1>
        <p className="text-sm sm:text-base text-[#0F1B2D]/75">{t.bookPage.sub}</p>
      </div>

      {/* Step Indicator */}
      <ol className="grid grid-cols-5 gap-2 border-b border-[#0F1B2D]/12 pb-5">
        {t.bookPage.steps.map((label, idx) => {
          const stepNum = idx + 1;
          const active = step === stepNum;
          const completed = step > stepNum;
          return (
            <li key={label} className="space-y-1.5">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  active || completed ? 'bg-[#0B1F3A]' : 'bg-[#0F1B2D]/12'
                }`}
              />
              <p
                className={`text-[11px] sm:text-xs font-medium truncate ${
                  active ? 'text-[#0B1F3A] font-semibold' : 'text-[#0F1B2D]/55'
                }`}
              >
                {stepNum}. {label}
              </p>
            </li>
          );
        })}
      </ol>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm text-red-900 space-y-3"
        >
          <p>{submitError}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B]"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.bookPage.sendWhatsapp}</span>
              </a>
            )}
            <a
              href={`tel:${business.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#0B1F3A]/25 text-[#0B1F3A] text-xs font-semibold hover:bg-[#F9F7F2]"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {t.bookPage.callPhone} {business.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}

      {/* Hidden honeypot field for automated bot detection */}
      {step <= 4 && (
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="bk-website">Website</label>
          <input
            id="bk-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
      )}

      {/* STEP 1: PROPERTY INFORMATION */}
      {step === 1 && (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-6 sm:p-9 space-y-6">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.bookPage.step1Title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="bk-name" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.fullName}
              </label>
              <input
                id="bk-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Dawit Bekele"
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              {errors.customerName && (
                <p className="text-xs text-red-700 mt-1">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor="bk-phone" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.phone}
              </label>
              <input
                id="bk-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+251 91 123 4567"
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="bk-email" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.email}
              </label>
              <input
                id="bk-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="bk-city" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.city}
              </label>
              <select
                id="bk-city"
                value={city}
                onChange={(e) => {
                  const next = e.target.value;
                  setCity(next);
                  const found = serviceAreas.find((c) => c.city === next);
                  setNeighborhood(found?.neighborhoods[0]?.name || '');
                }}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {serviceAreas.map((area) => (
                  <option key={area.city} value={area.city}>
                    {area.city}
                  </option>
                ))}
              </select>
              {errors.city && <p className="text-xs text-red-700 mt-1">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="bk-neigh" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.neighborhood}
              </label>
              {activeCityObj && activeCityObj.neighborhoods.length > 0 ? (
                <select
                  id="bk-neigh"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                >
                  {activeCityObj.neighborhoods.map((n) => (
                    <option key={n.name} value={n.name}>
                      {n.name} ({n.subCity})
                    </option>
                  ))}
                  <option value="Other Addis Ababa Neighborhood">{t.bookPage.otherAddis}</option>
                </select>
              ) : (
                <input
                  id="bk-neigh"
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder={t.bookPage.enterNeigh}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              )}
              {errors.neighborhood && (
                <p className="text-xs text-red-700 mt-1">{errors.neighborhood}</p>
              )}
            </div>

            <div>
              <label htmlFor="bk-type" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.propertyType}
              </label>
              <select
                id="bk-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {t.bookPage.propertyTypes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.propertyType && (
                <p className="text-xs text-red-700 mt-1">{errors.propertyType}</p>
              )}
            </div>

            <div>
              <label htmlFor="bk-size" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.propertySize}
              </label>
              <input
                id="bk-size"
                type="text"
                value={propertySize}
                onChange={(e) => setPropertySize(e.target.value)}
                placeholder={t.bookPage.propertySizePlaceholder}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bk-address" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.addressLabel}
              </label>
              <textarea
                id="bk-address"
                rows={2}
                value={addressInstructions}
                onChange={(e) => setAddressInstructions(e.target.value)}
                placeholder={t.bookPage.addressPlaceholder}
                className="w-full p-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B]"
            >
              <span>{t.bookPage.toStep2}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: SERVICE REQUIREMENTS */}
      {step === 2 && (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-6 sm:p-9 space-y-6">
          <div>
            <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.bookPage.step2Title}</h2>
            <p className="text-sm text-[#0F1B2D]/70 mt-1">{t.bookPage.step2Sub}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0F1B2D] mb-2.5">
              {t.bookPage.categoriesSelected(selectedServices.length)}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {SERVICE_CATEGORIES.map((cat) => {
                const isSelected = selectedServices.some((s) => s.categorySlug === cat.slug);
                const catLabel = language === 'am' ? cat.amharicTitle : cat.title;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleService(cat.slug, cat.title)}
                    className={`text-left px-3.5 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-[#F9F7F2] text-[#0F1B2D] border-[#0F1B2D]/12 hover:bg-[#EFEAE0]'
                    }`}
                  >
                    <span className="truncate">{catLabel}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            {errors.selectedServices && (
              <p className="text-xs text-red-700 mt-1.5">{errors.selectedServices}</p>
            )}
          </div>

          {selectedServices.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-[#0F1B2D]/10">
              <p className="text-xs font-semibold text-[#0B1F3A]">{t.bookPage.specificIssueTitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedServices.map((item) => {
                  const displayTitle = getCategoryDisplayTitle(item.categorySlug, item.categoryTitle);
                  return (
                    <div key={item.categorySlug}>
                      <label
                        htmlFor={`prob-${item.categorySlug}`}
                        className="block text-xs font-medium text-[#0F1B2D]/75 mb-1"
                      >
                        {displayTitle}
                      </label>
                      <input
                        id={`prob-${item.categorySlug}`}
                        type="text"
                        value={item.problem}
                        onChange={(e) => updateServiceProblem(item.categorySlug, e.target.value)}
                        placeholder={t.bookPage.specificIssuePlaceholder(displayTitle)}
                        className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-xs"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="bk-desc" className="block text-xs font-semibold mb-1.5">
              {t.bookPage.describeLabel}
            </label>
            <textarea
              id="bk-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.bookPage.describePlaceholder}
              className="w-full p-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            {errors.description && <p className="text-xs text-red-700 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="bk-prio" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.priorityLabel}
              </label>
              <select
                id="bk-prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {t.bookPage.priorities.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bk-date" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.preferredDate}
              </label>
              <input
                id="bk-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>
            <div>
              <label htmlFor="bk-time" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.preferredTime}
              </label>
              <select
                id="bk-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {t.bookPage.timeSlots.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="space-y-3">
            <label htmlFor="bk-photos" className="block text-xs font-semibold">
              {t.bookPage.uploadPhotosLabel}
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="bk-photos"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#0B1F3A]/35 bg-[#F9F7F2] text-xs font-semibold text-[#0B1F3A] cursor-pointer hover:bg-[#EFEAE0]"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                <span>{t.bookPage.addPhotos}</span>
                <input
                  id="bk-photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
              <span className="text-xs text-[#0F1B2D]/60">{t.bookPage.photosHelp}</span>
            </div>

            {photos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {photos.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-xl overflow-hidden border border-[#0F1B2D]/15 aspect-square"
                  >
                    <img
                      src={src}
                      alt={`Uploaded task preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label={`Remove photo ${idx + 1}`}
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="bk-notes" className="block text-xs font-semibold mb-1.5">
              {t.bookPage.notesLabel}
            </label>
            <input
              id="bk-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.bookPage.notesPlaceholder}
              className="w-full h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0F1B2D]/20 text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.bookPage.back}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B]"
            >
              <span>{t.bookPage.toStep3}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SERVICE TYPE */}
      {step === 3 && (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-6 sm:p-9 space-y-6">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.bookPage.step3Title}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.bookPage.serviceTypes.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={serviceType === opt.id}
                onClick={() => setServiceType(opt.id)}
                className={`text-left rounded-2xl p-5 border transition-colors space-y-1.5 ${
                  serviceType === opt.id
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-[#F9F7F2] text-[#0F1B2D] border-[#0F1B2D]/12 hover:bg-[#EFEAE0]'
                }`}
              >
                <p className="font-serif text-xl">{opt.title}</p>
                <p
                  className={`text-xs leading-relaxed ${
                    serviceType === opt.id ? 'text-white/80' : 'text-[#0F1B2D]/70'
                  }`}
                >
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>

          {serviceType === 'membership' && (
            <div className="pt-2">
              <label htmlFor="bk-plan" className="block text-xs font-semibold mb-1.5">
                {t.bookPage.whichPlan}
              </label>
              <select
                id="bk-plan"
                value={selectedPlanName}
                onChange={(e) => setSelectedPlanName(e.target.value)}
                className="w-full sm:w-80 h-11 px-3.5 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {membershipPlans.map((p) => (
                  <option key={p.id} value={p.name}>
                    {language === 'am' && amLocale
                      ? amLocale.plansAm[p.id]?.name || p.name
                      : p.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0F1B2D]/20 text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.bookPage.back}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B]"
            >
              <span>{t.bookPage.reviewBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW REQUEST */}
      {step === 4 && (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-6 sm:p-9 space-y-6">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">{t.bookPage.step4Title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm border-y border-[#0F1B2D]/12 py-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B45309]">{t.bookPage.customerProperty}</p>
              <p className="font-semibold text-[#0F1B2D]">{customerName}</p>
              <p className="text-[#0F1B2D]/75">{phone}</p>
              {email && <p className="text-[#0F1B2D]/75">{email}</p>}
              <p className="text-[#0F1B2D]/75">
                {neighborhood}, {city} ·{' '}
                {t.bookPage.propertyTypes.find((pt) => pt.value === propertyType)?.label ||
                  propertyType}
                {propertySize ? ` (${propertySize})` : ''}
              </p>
              {addressInstructions && (
                <p className="text-xs text-[#0F1B2D]/65">{addressInstructions}</p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B45309]">{t.bookPage.scopeTiming}</p>
              <p className="font-semibold text-[#0F1B2D]">
                {serviceType === 'membership'
                  ? `${selectedServiceTypeLabel} (${getPlanDisplayName(selectedPlanName)})`
                  : selectedServiceTypeLabel}
              </p>
              <p className="text-[#0F1B2D]/75">
                {t.bookPage.categoriesLabel}:{' '}
                {selectedServices
                  .map((s) => getCategoryDisplayTitle(s.categorySlug, s.categoryTitle))
                  .join(', ')}
              </p>
              <p className="text-[#0F1B2D]/75">
                {t.bookPage.priorityDisplay}:{' '}
                {t.bookPage.priorities.find((p) => p.value === priority)?.label || priority}
              </p>
              <p className="text-[#0F1B2D]/75">
                {t.bookPage.preferredSchedule}: {preferredDate || t.bookPage.flexibleDate} ·{' '}
                {t.bookPage.timeSlots.find((s) => s.value === preferredTime)?.label || preferredTime}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-xs font-semibold text-[#0B1F3A]">{t.bookPage.taskDescription}</p>
            <p className="text-[#0F1B2D]/80 leading-relaxed">{description}</p>
            {photos.length > 0 && (
              <p className="text-xs text-[#0F1B2D]/60">
                {t.bookPage.photosAttached(photos.length)}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0F1B2D]/20 text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.bookPage.back}</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B] disabled:opacity-60"
            >
              <span>{submitting ? t.bookPage.submitting : t.bookPage.submitBtn}</span>
              <Check className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: SUBMITTED */}
      {step === 5 && (
        <div className="rounded-3xl bg-white border border-[#0F1B2D]/12 p-8 sm:p-10 space-y-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-9 h-9 text-[#0B1F3A] shrink-0" aria-hidden="true" />
            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-[#B45309] tabular-nums">
                {t.bookPage.refLabel}: {submittedRef}
              </p>
              <h2 className="font-serif text-3xl text-[#0F1B2D]">{t.bookPage.step5Title}</h2>
              <p className="text-sm sm:text-base text-[#0F1B2D]/75 leading-relaxed">
                {t.bookPage.step5Body}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#0F1B2D]/10">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#15325B]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.bookPage.sendWhatsapp}</span>
              </a>
            )}
            <a
              href={`tel:${business.whatsappNumber}`}
              className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-[#0B1F3A]/25 bg-[#F9F7F2] text-[#0B1F3A] text-sm font-semibold hover:bg-[#EFEAE0]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>
                {t.bookPage.callPhone} {business.phoneDisplay}
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            <AppLink
              to={authUser ? '/portal/' : '/login/'}
              preserveLang={false}
              className="font-semibold text-[#0B1F3A] hover:underline"
            >
              {authUser ? t.bookPage.trackPortal : t.bookPage.signinTrack}
            </AppLink>
            <AppLink
              to="/"
              className="text-[#0F1B2D]/70 hover:text-[#0F1B2D]"
            >
              {t.bookPage.returnHome}
            </AppLink>
          </div>
        </div>
      )}
    </div>
  );
}
