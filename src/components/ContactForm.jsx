import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import Button from './Button';

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Website Development',
  'E-commerce Development',
  'Web Application Development',
  'Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,30}$/;

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  website: '', // Honeypot field
};

export default function ContactForm({ preselectedService = '' }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const validate = (values) => {
    const nextErrors = {};
    const name = values.fullName.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const message = values.message.trim();

    if (name.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone && !PHONE_REGEX.test(phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select a service you are interested in.';
    }
    if (message.length < 10) {
      nextErrors.message = 'Please share at least 10 characters about your project.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.type === 'submitting') return;

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok) {
        if (payload.fields && typeof payload.fields === 'object') {
          setErrors(payload.fields);
        }
        setStatus({
          type: 'error',
          message:
            payload.error ||
            'Unable to send your enquiry right now. Please try again shortly.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          payload.message ||
          'Thank you! Your enquiry has been received. Our team will get back to you shortly.',
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message:
          'A network error occurred while sending your enquiry. Please check your connection and try again.',
      });
    }
  };

  const isSubmitting = status.type === 'submitting';

  const inputBaseClass =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0A2540] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0A9BFF]/30 focus:border-[#0A9BFF]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-9 shadow-lg shadow-slate-900/5"
    >
      {/* Hidden honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {status.type === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry Sent Successfully</p>
            <p className="mt-0.5 text-emerald-800">{status.message}</p>
          </div>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#E5202B]/30 bg-[#E5202B]/5 p-4 text-sm text-[#0A2540]"
        >
          <AlertCircle className="w-5 h-5 text-[#E5202B] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#E5202B]">Submission Failed</p>
            <p className="mt-0.5 text-[#33475B]">{status.message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-[#0A2540] mb-2"
          >
            Full Name <span className="text-[#E5202B]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-[#E5202B]' : 'border-slate-200'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-[#E5202B]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-[#0A2540] mb-2"
          >
            Email Address <span className="text-[#E5202B]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${
              errors.email ? 'border-[#E5202B]' : 'border-slate-200'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-[#E5202B]">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#0A2540] mb-2"
          >
            Phone Number <span className="text-slate-400 font-medium normal-case">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${
              errors.phone ? 'border-[#E5202B]' : 'border-slate-200'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-[#E5202B]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-bold uppercase tracking-wider text-[#0A2540] mb-2"
          >
            Service Interested In <span className="text-[#E5202B]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.service)}
            className={`${inputBaseClass} ${
              errors.service ? 'border-[#E5202B]' : 'border-slate-200'
            }`}
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs font-medium text-[#E5202B]">{errors.service}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-xs font-bold uppercase tracking-wider text-[#0A2540] mb-2"
        >
          Project Details / Message <span className="text-[#E5202B]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your project scope, goals, and timeline..."
          value={formData.message}
          onChange={handleChange}
          disabled={isSubmitting}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} resize-y min-h-[120px] ${
            errors.message ? 'border-[#E5202B]' : 'border-slate-200'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-[#E5202B]">{errors.message}</p>
        )}
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto min-w-[200px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
