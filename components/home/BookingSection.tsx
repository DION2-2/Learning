'use client';

import { useState, type FormEvent } from 'react';

import type { PartySizeOption } from './content';

type BookingSectionProps = {
  eyebrow: string;
  title: string;
  contact: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  partySizeLabel: string;
  partySizeOptions: PartySizeOption[];
  dateLabel: string;
  timeLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  successMessage: string;
};

type SubmitState = {
  kind: 'idle' | 'success' | 'error';
  message: string;
};

export function BookingSection({
  eyebrow,
  title,
  contact,
  nameLabel,
  namePlaceholder,
  phoneLabel,
  phonePlaceholder,
  emailLabel,
  emailPlaceholder,
  partySizeLabel,
  partySizeOptions,
  dateLabel,
  timeLabel,
  notesLabel,
  notesPlaceholder,
  submitLabel,
  submittingLabel,
  successMessage,
}: BookingSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle', message: '' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setSubmitState({ kind: 'idle', message: '' });

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_name: String(formData.get('customer_name') ?? '').trim(),
          phone: String(formData.get('phone') ?? '').trim(),
          email: String(formData.get('email') ?? '').trim(),
          party_size: Number(formData.get('party_size')),
          booking_date: String(formData.get('booking_date') ?? '').trim(),
          booking_time: String(formData.get('booking_time') ?? '').trim(),
          special_request: String(formData.get('special_request') ?? '').trim(),
        }),
      });

      const result = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.message ?? '预约提交失败，请稍后再试。');
      }

      form.reset();
      setSubmitState({ kind: 'success', message: successMessage });
    } catch (error) {
      setSubmitState({
        kind: 'error',
        message: error instanceof Error ? error.message : '预约提交失败，请稍后再试。',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="booking" className="booking">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{contact}</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          {nameLabel}
          <input required name="customer_name" type="text" placeholder={namePlaceholder} autoComplete="name" />
        </label>
        <label>
          {phoneLabel}
          <input required name="phone" type="tel" placeholder={phonePlaceholder} autoComplete="tel" />
        </label>
        <label>
          {emailLabel}
          <input required name="email" type="email" placeholder={emailPlaceholder} autoComplete="email" />
        </label>
        <label>
          {partySizeLabel}
          <select required name="party_size" defaultValue={partySizeOptions[0]?.value ?? ''}>
            {partySizeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {dateLabel}
          <input required name="booking_date" type="date" min={new Date().toISOString().slice(0, 10)} />
        </label>
        <label>
          {timeLabel}
          <input required name="booking_time" type="time" />
        </label>
        <label className="field-span-2">
          {notesLabel}
          <textarea name="special_request" rows={4} placeholder={notesPlaceholder} />
        </label>
        <div className="booking-actions field-span-2">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? submittingLabel : submitLabel}
          </button>
          <p
            className={submitState.kind === 'error' ? 'booking-feedback error' : 'booking-feedback'}
            aria-live="polite"
          >
            {submitState.message}
          </p>
        </div>
      </form>
    </section>
  );
}
