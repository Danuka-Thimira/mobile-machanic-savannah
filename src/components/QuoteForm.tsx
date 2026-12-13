'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';

interface QuoteFormProps {
  defaultService?: string;
}

export function QuoteForm({ defaultService = '' }: QuoteFormProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [area, setArea] = useState('Savannah Historic District');
  const [serviceType, setServiceType] = useState(defaultService || 'General Repair / Not Sure');
  const [issue, setIssue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedVehicle = vehicle.trim();
    const trimmedIssue = issue.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digits = trimmedContact.replace(/\D/g, '');
    const looksLikePhone = digits.length >= 7;

    if (!looksLikeEmail && !looksLikePhone) {
      setError('Please enter a valid phone number or email address.');
      return;
    }

    if (!trimmedVehicle) {
      setError('Please enter your vehicle year, make, and model.');
      return;
    }

    if (!trimmedIssue) {
      setError('Please briefly describe what the vehicle is doing.');
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    const mailBody = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nVehicle: ${vehicle}\nArea: ${area}\nService: ${serviceType}\nIssue: ${issue}`
    );

    return (
      <div className="border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-neutral-950">
              Quote Request Ready
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Your details for the <span className="font-semibold text-neutral-900">{vehicle}</span> in{' '}
              <span className="font-semibold text-neutral-900">{area}</span> are prepared below.
              Because this static site has no live dispatch server connected yet, tap Call or Send by Email to reach us directly.
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-200 pt-4 text-sm text-neutral-700 space-y-1">
          <p><span className="font-medium text-neutral-950">Name:</span> {name}</p>
          <p><span className="font-medium text-neutral-950">Phone / Email:</span> {contact}</p>
          <p><span className="font-medium text-neutral-950">Service:</span> {serviceType}</p>
          <p><span className="font-medium text-neutral-950">Issue:</span> {issue}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-neutral-950 rounded-md hover:bg-neutral-800 transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Now for Quote</span>
          </a>
          <a
            href={`${BUSINESS.emailHref}?subject=${encodeURIComponent(`Quote Request: ${vehicle} (${area})`)}&body=${mailBody}`}
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-neutral-950 border border-neutral-300 bg-white rounded-md hover:border-neutral-950 transition-colors"
          >
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-neutral-600 hover:text-neutral-950"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && (
        <div
          role="alert"
          className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
            Your Name *
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Lee"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label htmlFor="quote-contact" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
            Phone or Email *
          </label>
          <input
            id="quote-contact"
            name="contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="(912) 555-0199"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-vehicle" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
            Vehicle (Year, Make, Model) *
          </label>
          <input
            id="quote-vehicle"
            name="vehicle"
            type="text"
            required
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="2018 Honda Accord"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label htmlFor="quote-area" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
            Savannah Area
          </label>
          <select
            id="quote-area"
            name="area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 focus:outline-none focus:border-neutral-950"
          >
            {BUSINESS.serviceAreas.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
          Service Needed
        </label>
        <select
          id="quote-service"
          name="serviceType"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 focus:outline-none focus:border-neutral-950"
        >
          <option value="General Repair / Not Sure">General Repair / Not Sure</option>
          {BUSINESS.services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="quote-issue" className="block text-xs font-mono-meta text-neutral-700 mb-1.5">
          What is happening? *
        </label>
        <textarea
          id="quote-issue"
          name="issue"
          rows={3}
          required
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Car clicks when turning the key in my driveway."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-neutral-950 rounded-md hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Prepare Quote Request
        </button>
        <p className="text-xs text-neutral-500">
          Need help now? Call{' '}
          <a href={BUSINESS.phoneHref} className="text-neutral-950 underline underline-offset-2">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
