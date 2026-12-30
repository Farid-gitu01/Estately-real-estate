import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { Property } from '../types/property';

interface ConsultationModalProps {
  isOpen: boolean;
  preselectedProperty?: Property | null;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'Private Viewing' | 'Buying Consultation' | 'Property Valuation' | 'Off-Market Access';
  propertyId: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  preselectedProperty,
  onClose,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: preselectedProperty ? 'Private Viewing' : 'Buying Consultation',
    propertyId: preselectedProperty?.id ?? '',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        inquiryType: preselectedProperty ? 'Private Viewing' : prev.inquiryType,
        propertyId: preselectedProperty?.id ?? '',
      }));
      setErrors({});
      setReferenceId(null);
    }
  }, [isOpen, preselectedProperty]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please provide a reachable phone number.';
    }
    if (form.message.trim().length > 0 && form.message.trim().length < 10) {
      next.message = 'Please add a brief note (at least 10 characters) or leave blank.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      const code = `EST-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmitting(false);
      setReferenceId(code);
    }, 650);
  };

  const handleResetAndClose = () => {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      inquiryType: 'Buying Consultation',
      propertyId: '',
      preferredDate: '',
      message: '',
    });
    setReferenceId(null);
    setErrors({});
    onClose();
  };

  const selectedPropName = PROPERTIES.find((p) => p.id === form.propertyId)?.name;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        className="fixed inset-0 bg-forest-dark/75 backdrop-blur-sm animate-modal-backdrop"
        onClick={handleResetAndClose}
      />

      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-ivory shadow-modal animate-modal-panel border border-ivory-border">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-ivory-border px-7 py-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Private Consultation
            </p>
            <h2
              id="consultation-modal-title"
              className="mt-1 font-serif text-[2rem] font-medium leading-tight text-forest"
            >
              {referenceId ? 'Request Received' : 'Schedule a Visit'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close consultation modal"
            className="p-2 text-charcoal transition-colors hover:text-forest focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        {referenceId ? (
          <div className="px-7 py-12 text-center">
            <CheckCircle2
              className="mx-auto h-12 w-12 text-forest"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <p className="mt-6 font-serif text-[1.85rem] text-forest">
              Thank you, {form.fullName.trim()}.
            </p>
            <p className="mx-auto mt-3 max-w-sm text-[0.9rem] leading-relaxed text-charcoal-muted">
              A senior ESTATELY advisor will reach out within one business day to confirm your{' '}
              {form.inquiryType.toLowerCase()}
              {selectedPropName ? ` for ${selectedPropName}` : ''}.
            </p>
            <p className="mt-6 inline-block border border-ivory-border bg-white px-4 py-2 text-[0.72rem] uppercase tracking-[0.16em] text-charcoal-light tabular-nums">
              Reference: <span className="font-semibold text-forest">{referenceId}</span>
            </p>
            <div className="mt-9">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="bg-forest px-8 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark"
              >
                Return to Portfolio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 px-7 py-7" noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
                >
                  Full Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Eleanor Vance"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`mt-1.5 w-full border-b bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none ${
                    errors.fullName ? 'border-red-700' : 'border-ivory-border focus:border-forest'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
                >
                  Phone Number *
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (310) 555-0194"
                  aria-invalid={Boolean(errors.phone)}
                  className={`mt-1.5 w-full border-b bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none ${
                    errors.phone ? 'border-red-700' : 'border-ivory-border focus:border-forest'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="consult-email"
                className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
              >
                Email Address *
              </label>
              <input
                id="consult-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@domain.com"
                aria-invalid={Boolean(errors.email)}
                className={`mt-1.5 w-full border-b bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none ${
                  errors.email ? 'border-red-700' : 'border-ivory-border focus:border-forest'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-type"
                  className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
                >
                  Inquiry Type
                </label>
                <select
                  id="consult-type"
                  value={form.inquiryType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      inquiryType: e.target.value as FormState['inquiryType'],
                    })
                  }
                  className="editorial-select appearance-none mt-1.5 w-full border-b border-ivory-border bg-transparent py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
                >
                  <option value="Private Viewing">Private Viewing</option>
                  <option value="Buying Consultation">Buying Consultation</option>
                  <option value="Property Valuation">Property Valuation</option>
                  <option value="Off-Market Access">Off-Market Access</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-date"
                  className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
                >
                  Preferred Date
                </label>
                <input
                  id="consult-date"
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="mt-1.5 w-full border-b border-ivory-border bg-transparent py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="consult-property"
                className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
              >
                Residence of Interest
              </label>
              <select
                id="consult-property"
                value={form.propertyId}
                onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
                className="editorial-select appearance-none mt-1.5 w-full border-b border-ivory-border bg-transparent py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
              >
                <option value="">General Advisory Inquiry</option>
                {PROPERTIES.map((prop) => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name} — {prop.location} ({prop.priceFormatted})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="consult-message"
                className="block text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-charcoal-light"
              >
                Notes (Optional)
              </label>
              <textarea
                id="consult-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share architectural preferences, ideal timeline, or questions..."
                className={`mt-1.5 w-full resize-none border-b bg-transparent py-2 text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none ${
                  errors.message ? 'border-red-700' : 'border-ivory-border focus:border-forest'
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2.5 bg-forest px-6 py-4 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-gold" />
                    Submitting Request...
                  </>
                ) : (
                  'Confirm Consultation Request'
                )}
              </button>
              <p className="mt-3 text-center text-[0.72rem] text-charcoal-light">
                Your inquiry is handled with complete discretion by our senior advisory desk.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
