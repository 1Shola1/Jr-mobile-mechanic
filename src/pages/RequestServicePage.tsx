import { useMemo, useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ArrowUpRight, CheckCircle2, Clock, Phone } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS, SERVICES } from '../data/business';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  FIELD_LIMITS,
  generateReferenceCode,
  SERVICE_MODE_LABELS,
  TIME_WINDOW_LABELS,
  validateServiceRequest,
  type ServiceMode,
  type ServiceRequestInput,
  type TimeWindow,
} from '../lib/validation';
import { Link, usePageMeta, useRouter } from '../lib/router';
import { useFirebase } from '../contexts/FirebaseContext';

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

interface SubmittedSummary {
  referenceCode: string;
  customerName: string;
  phone: string;
  serviceMode: ServiceMode;
  serviceType: string;
  vehicleSummary: string;
  serviceArea: string;
  preferredDate: string;
  preferredTimeWindow: TimeWindow;
}

export function RequestServicePage() {
  const { search } = useRouter();
  const { ownerSettings } = useFirebase();

  usePageMeta(
    'Request Service – JR Mobile Mechanic Repair',
    'Submit an online service request for mobile mechanic or Los Angeles workshop repair. Requests are saved as pending confirmation until accepted.'
  );

  const initialParams = useMemo(() => {
    const params = new URLSearchParams(search);
    const paramMode = params.get('mode');
    const mode: ServiceMode =
      paramMode === 'mobile' || paramMode === 'workshop' || paramMode === 'either'
        ? paramMode
        : 'mobile';
    const paramService = params.get('service');
    const matchedService = SERVICES.find(
      (s) => s.title.toLowerCase() === (paramService || '').toLowerCase()
    );
    const paramArea = params.get('area') || '';
    const matchedArea = SERVICE_AREAS.find(
      (a) => a.name.toLowerCase() === paramArea.toLowerCase()
    );

    // Optional quick vehicle string parse from homepage strip (e.g. "2019 Honda Civic")
    const vehicleParam = (params.get('vehicle') || '').trim();
    const parts = vehicleParam.split(/\s+/).filter(Boolean);
    const hasYear = parts.length > 0 && /^(19|20)[0-9]{2}$/.test(parts[0]);
    const vehicleYear = hasYear ? parts[0] : '';
    const vehicleMake = hasYear ? parts[1] || '' : parts[0] || '';
    const vehicleModel = hasYear ? parts.slice(2).join(' ') : parts.slice(1).join(' ');

    return {
      mode,
      serviceType: matchedService?.title || SERVICES[0].title,
      serviceArea: matchedArea?.name || 'Los Angeles',
      locationDetails: !matchedArea && paramArea ? paramArea : '',
      vehicleYear,
      vehicleMake,
      vehicleModel,
    };
  }, [search]);

  const [form, setForm] = useState<ServiceRequestInput>({
    customerName: '',
    phone: '',
    email: '',
    serviceMode: initialParams.mode,
    serviceType: initialParams.serviceType,
    vehicleYear: initialParams.vehicleYear,
    vehicleMake: initialParams.vehicleMake,
    vehicleModel: initialParams.vehicleModel,
    serviceArea: initialParams.serviceArea,
    locationDetails: initialParams.locationDetails,
    problemDescription: '',
    preferredDate: getDefaultDate(),
    preferredTimeWindow: 'morning',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const updateField = <K extends keyof ServiceRequestInput>(
    field: K,
    value: ServiceRequestInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateServiceRequest(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    setSubmitting(true);
    const referenceCode = generateReferenceCode();

    const payload: Record<string, unknown> = {
      referenceCode,
      customerName: form.customerName.trim().slice(0, FIELD_LIMITS.customerName.max),
      phone: form.phone.trim().slice(0, FIELD_LIMITS.phone.max),
      serviceMode: form.serviceMode,
      serviceType: form.serviceType.trim().slice(0, FIELD_LIMITS.serviceType.max),
      vehicleYear: form.vehicleYear.trim(),
      vehicleMake: form.vehicleMake.trim().slice(0, FIELD_LIMITS.vehicleMake.max),
      vehicleModel: form.vehicleModel.trim().slice(0, FIELD_LIMITS.vehicleModel.max),
      serviceArea: form.serviceArea.trim().slice(0, FIELD_LIMITS.serviceArea.max),
      locationDetails: form.locationDetails.trim().slice(0, FIELD_LIMITS.locationDetails.max),
      problemDescription: form.problemDescription
        .trim()
        .slice(0, FIELD_LIMITS.problemDescription.max),
      preferredDate: form.preferredDate.trim(),
      preferredTimeWindow: form.preferredTimeWindow,
      status: 'pending_confirmation',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const trimmedEmail = form.email.trim();
    if (trimmedEmail) {
      payload.email = trimmedEmail.slice(0, FIELD_LIMITS.email.max);
    }

    try {
      await addDoc(collection(db, 'serviceRequests'), payload);
      setSubmitted({
        referenceCode,
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        serviceMode: form.serviceMode,
        serviceType: form.serviceType,
        vehicleSummary: `${form.vehicleYear.trim()} ${form.vehicleMake.trim()} ${form.vehicleModel.trim()}`,
        serviceArea: form.serviceArea,
        preferredDate: form.preferredDate,
        preferredTimeWindow: form.preferredTimeWindow,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'serviceRequests');
      } catch {
        setSubmitError(
          `We could not save your request right now. Please try again or call ${BUSINESS.phoneDisplay} directly.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full h-11 px-4 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-[#111315] text-sm placeholder:text-[#8A9199] focus:bg-white focus:border-[#2F52A3] focus:outline-none transition-colors';

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-8">
        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-7 md:p-10 space-y-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-7 h-7 text-[#2F52A3] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#2F52A3]">Pending confirmation</p>
              <h1 className="font-display font-bold text-2xl md:text-3xl text-[#111315] tracking-tight">
                Booking request received
              </h1>
              <p className="text-sm md:text-[15px] text-[#525860] leading-relaxed">
                This request is <strong className="text-[#111315]">not a confirmed appointment</strong> yet. {BUSINESS.name} will review your vehicle details and contact you to confirm availability and an indicative estimate range.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-y border-[#ECEEF1] py-6 text-sm">
            <div>
              <p className="text-xs text-[#646B73]">Reference number</p>
              <p className="font-semibold text-[#111315] tabular-nums mt-0.5">
                {submitted.referenceCode}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#646B73]">Requested slot (pending)</p>
              <p className="text-[#111315] tabular-nums mt-0.5">
                {submitted.preferredDate} · {TIME_WINDOW_LABELS[submitted.preferredTimeWindow]}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#646B73]">Vehicle</p>
              <p className="text-[#111315] mt-0.5">{submitted.vehicleSummary}</p>
            </div>
            <div>
              <p className="text-xs text-[#646B73]">Service requested</p>
              <p className="text-[#111315] mt-0.5">{submitted.serviceType}</p>
            </div>
            <div>
              <p className="text-xs text-[#646B73]">Service preference</p>
              <p className="text-[#111315] mt-0.5">
                {SERVICE_MODE_LABELS[submitted.serviceMode]}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#646B73]">Area & callback phone</p>
              <p className="text-[#111315] mt-0.5">
                {submitted.serviceArea} · <span className="tabular-nums">{submitted.phone}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
            <a
              href={BUSINESS.phoneHref}
              className="min-h-[46px] px-5 inline-flex items-center justify-center gap-2 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Urgent? Call {BUSINESS.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm((prev) => ({
                  ...prev,
                  locationDetails: '',
                  problemDescription: '',
                }));
              }}
              className="min-h-[46px] px-5 inline-flex items-center justify-center bg-[#F4F5F6] border border-[#DFE3E7] text-[#111315] font-semibold text-sm rounded-full hover:border-[#111315] transition-colors"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-3">
            <h1 className="font-display font-bold text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] tracking-tight">
              <span className="text-[#111315] block">Request service</span>
              <span className="text-[#8A9199] block">Mobile or workshop</span>
            </h1>
            <p className="text-sm md:text-base text-[#525860] leading-relaxed max-w-2xl">
              Your preferred date and time will be saved as{' '}
              <strong className="text-[#111315]">pending confirmation</strong> until {BUSINESS.name} reviews the job and accepts it.
            </p>
          </div>

          {!ownerSettings.acceptingRequests && (
            <div className="bg-white border border-[#2F52A3]/40 rounded-2xl p-4 text-sm text-[#111315]">
              Online requests are currently paused. Please call{' '}
              <a href={BUSINESS.phoneHref} className="text-[#2F52A3] font-semibold underline">
                {BUSINESS.phoneDisplay}
              </a>{' '}
              for immediate help.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-8 space-y-7"
          >
            {/* Service Mode Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#111315]">
                Where would you prefer service?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { value: 'mobile', label: 'Mobile visit', sub: 'At home or workplace' },
                    { value: 'workshop', label: 'Workshop bay', sub: '12209 Berendo Ave, LA' },
                    { value: 'either', label: 'Not sure yet', sub: 'Recommend best option' },
                  ] as { value: ServiceMode; label: string; sub: string }[]
                ).map((option) => {
                  const active = form.serviceMode === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('serviceMode', option.value)}
                      className={`p-4 text-left rounded-xl border transition-colors ${
                        active
                          ? 'bg-[#111315] border-[#111315] text-white'
                          : 'bg-[#F7F8FA] border-[#DFE3E7] text-[#111315] hover:border-[#9CA3AB]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{option.label}</span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-white/75' : 'text-[#646B73]'
                        }`}
                      >
                        {option.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.serviceMode && (
                <p className="text-xs text-[#B42318]">{errors.serviceMode}</p>
              )}
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="field-customerName" className="block text-sm font-medium text-[#111315]">
                  Full name <span className="text-[#2F52A3]">*</span>
                </label>
                <input
                  id="field-customerName"
                  type="text"
                  maxLength={FIELD_LIMITS.customerName.max}
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  placeholder="Alex Ramirez"
                  className={inputCls}
                />
                {errors.customerName && (
                  <p className="text-xs text-[#B42318]">{errors.customerName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="field-phone" className="block text-sm font-medium text-[#111315]">
                  Phone number <span className="text-[#2F52A3]">*</span>
                </label>
                <input
                  id="field-phone"
                  type="tel"
                  maxLength={FIELD_LIMITS.phone.max}
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="(310) 555-0192"
                  className={`${inputCls} tabular-nums`}
                />
                {errors.phone && (
                  <p className="text-xs text-[#B42318]">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="field-email" className="block text-sm font-medium text-[#111315]">
                  Email <span className="text-[#646B73] font-normal">(optional)</span>
                </label>
                <input
                  id="field-email"
                  type="email"
                  maxLength={FIELD_LIMITS.email.max}
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={inputCls}
                />
                {errors.email && (
                  <p className="text-xs text-[#B42318]">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="space-y-4 pt-4 border-t border-[#ECEEF1]">
              <p className="text-sm font-semibold text-[#111315]">Vehicle details</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="field-vehicleYear" className="block text-xs text-[#525860]">
                    Year <span className="text-[#2F52A3]">*</span>
                  </label>
                  <input
                    id="field-vehicleYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={form.vehicleYear}
                    onChange={(e) =>
                      updateField('vehicleYear', e.target.value.replace(/[^0-9]/g, '').slice(0, 4))
                    }
                    placeholder="2019"
                    className={`${inputCls} tabular-nums`}
                  />
                  {errors.vehicleYear && (
                    <p className="text-xs text-[#B42318]">{errors.vehicleYear}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="field-vehicleMake" className="block text-xs text-[#525860]">
                    Make <span className="text-[#2F52A3]">*</span>
                  </label>
                  <input
                    id="field-vehicleMake"
                    type="text"
                    maxLength={FIELD_LIMITS.vehicleMake.max}
                    value={form.vehicleMake}
                    onChange={(e) => updateField('vehicleMake', e.target.value)}
                    placeholder="Honda"
                    className={inputCls}
                  />
                  {errors.vehicleMake && (
                    <p className="text-xs text-[#B42318]">{errors.vehicleMake}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="field-vehicleModel" className="block text-xs text-[#525860]">
                    Model <span className="text-[#2F52A3]">*</span>
                  </label>
                  <input
                    id="field-vehicleModel"
                    type="text"
                    maxLength={FIELD_LIMITS.vehicleModel.max}
                    value={form.vehicleModel}
                    onChange={(e) => updateField('vehicleModel', e.target.value)}
                    placeholder="Civic"
                    className={inputCls}
                  />
                  {errors.vehicleModel && (
                    <p className="text-xs text-[#B42318]">{errors.vehicleModel}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Service & Symptom */}
            <div className="space-y-4 pt-4 border-t border-[#ECEEF1]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="field-serviceType" className="block text-sm font-medium text-[#111315]">
                    Service needed <span className="text-[#2F52A3]">*</span>
                  </label>
                  <select
                    id="field-serviceType"
                    value={form.serviceType}
                    onChange={(e) => updateField('serviceType', e.target.value)}
                    className={inputCls}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="General inspection / unsure">General inspection / unsure</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="field-serviceArea" className="block text-sm font-medium text-[#111315]">
                    Service area <span className="text-[#2F52A3]">*</span>
                  </label>
                  <select
                    id="field-serviceArea"
                    value={form.serviceArea}
                    onChange={(e) => updateField('serviceArea', e.target.value)}
                    className={inputCls}
                  >
                    {SERVICE_AREAS.map((area) => (
                      <option key={area.slug} value={area.name}>
                        {area.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="field-locationDetails" className="block text-sm font-medium text-[#111315]">
                  {form.serviceMode === 'workshop'
                    ? 'Workshop drop-off note or ZIP code'
                    : 'Address, cross-street, or ZIP code'}{' '}
                  <span className="text-[#2F52A3]">*</span>
                </label>
                <input
                  id="field-locationDetails"
                  type="text"
                  maxLength={FIELD_LIMITS.locationDetails.max}
                  value={form.locationDetails}
                  onChange={(e) => updateField('locationDetails', e.target.value)}
                  placeholder={
                    form.serviceMode === 'workshop'
                      ? 'Able to drop off at 12209 Berendo Ave'
                      : 'e.g. 90044, driveway parking available'
                  }
                  className={inputCls}
                />
                {errors.locationDetails && (
                  <p className="text-xs text-[#B42318]">{errors.locationDetails}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="field-problemDescription" className="block text-sm font-medium text-[#111315]">
                  What is happening with the vehicle? <span className="text-[#2F52A3]">*</span>
                </label>
                <textarea
                  id="field-problemDescription"
                  rows={4}
                  maxLength={FIELD_LIMITS.problemDescription.max}
                  value={form.problemDescription}
                  onChange={(e) => updateField('problemDescription', e.target.value)}
                  placeholder="Describe any warning lights, noises, leaks, or whether the car currently starts."
                  className="w-full p-4 rounded-xl bg-[#F7F8FA] border border-[#DFE3E7] text-[#111315] text-sm placeholder:text-[#8A9199] focus:bg-white focus:border-[#2F52A3] focus:outline-none resize-y transition-colors"
                />
                <div className="flex items-center justify-between text-xs text-[#646B73]">
                  <span>
                    {errors.problemDescription ? (
                      <span className="text-[#B42318]">{errors.problemDescription}</span>
                    ) : (
                      'Include any relevant details.'
                    )}
                  </span>
                  <span className="tabular-nums">
                    {form.problemDescription.length}/{FIELD_LIMITS.problemDescription.max}
                  </span>
                </div>
              </div>
            </div>

            {/* Preferred Date & Window */}
            <div className="space-y-4 pt-4 border-t border-[#ECEEF1]">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-sm font-semibold text-[#111315]">Preferred date & window</p>
                <span className="text-xs font-medium text-[#2F52A3]">Pending confirmation</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="field-preferredDate" className="block text-xs text-[#525860]">
                    Requested date <span className="text-[#2F52A3]">*</span>
                  </label>
                  <input
                    id="field-preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    className={`${inputCls} tabular-nums`}
                  />
                  {errors.preferredDate && (
                    <p className="text-xs text-[#B42318]">{errors.preferredDate}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="field-preferredTimeWindow" className="block text-xs text-[#525860]">
                    Preferred window <span className="text-[#2F52A3]">*</span>
                  </label>
                  <select
                    id="field-preferredTimeWindow"
                    value={form.preferredTimeWindow}
                    onChange={(e) => updateField('preferredTimeWindow', e.target.value as TimeWindow)}
                    className={inputCls}
                  >
                    {(Object.keys(TIME_WINDOW_LABELS) as TimeWindow[]).map((key) => (
                      <option key={key} value={key}>
                        {TIME_WINDOW_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {submitError && (
              <div className="p-3.5 rounded-xl bg-[#FEF3F2] border border-[#FECDCA] text-sm text-[#B42318]">
                {submitError}
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#646B73] max-w-sm leading-relaxed">
                Submitting logs your request as pending confirmation. No payment is collected online.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[48px] pl-6 pr-2 inline-flex items-center justify-center gap-3 bg-[#111315] hover:bg-[#23272C] disabled:opacity-60 text-white font-semibold text-sm rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <span>{submitting ? 'Sending request…' : 'Submit Booking Request'}</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </form>
        </div>

        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#2F52A3]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <p className="text-sm font-semibold">Pending confirmation</p>
            </div>
            <p className="text-sm text-[#525860] leading-relaxed">
              Your requested date and time window are not automatically reserved. We follow up directly by phone or email to confirm availability and provide an indicative estimate range.
            </p>
          </div>

          <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 space-y-4">
            <p className="text-sm font-bold text-[#111315]">Need immediate help?</p>
            <p className="text-sm text-[#525860] leading-relaxed">
              If your vehicle will not start or you want to check availability right now, calling is quickest.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="w-full min-h-[44px] px-4 inline-flex items-center justify-center gap-2 bg-[#F4F5F6] border border-[#DFE3E7] hover:border-[#111315] text-[#111315] font-semibold text-sm rounded-full transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#2F52A3]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="text-xs text-[#646B73]">
              Hours:{' '}
              {ownerSettings.hoursPublished && ownerSettings.hoursSummary
                ? ownerSettings.hoursSummary
                : BUSINESS.hoursFallback}
            </p>
          </div>

          <p className="text-xs text-[#646B73] px-1">
            By submitting a request you agree to our{' '}
            <Link to="/privacy-policy/" className="text-[#111315] underline underline-offset-4 hover:text-[#2F52A3]">
              Privacy Policy
            </Link>
            . Contact details are visible only to the business owner.
          </p>
        </aside>
      </div>
    </div>
  );
}
