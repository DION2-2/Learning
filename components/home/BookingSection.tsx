import type { PartySizeOption } from './content';

type BookingSectionProps = {
  eyebrow: string;
  title: string;
  contact: string;
  nameLabel: string;
  namePlaceholder: string;
  partySizeLabel: string;
  partySizeOptions: PartySizeOption[];
  dateLabel: string;
  submitLabel: string;
};

export function BookingSection({
  eyebrow,
  title,
  contact,
  nameLabel,
  namePlaceholder,
  partySizeLabel,
  partySizeOptions,
  dateLabel,
  submitLabel,
}: BookingSectionProps) {
  return (
    <section id="booking" className="booking">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{contact}</p>
      </div>

      <form className="booking-form">
        <label>
          {nameLabel}
          <input type="text" placeholder={namePlaceholder} />
        </label>
        <label>
          {partySizeLabel}
          <select defaultValue="2">
            {partySizeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {dateLabel}
          <input type="date" />
        </label>
        <button type="button">{submitLabel}</button>
      </form>
    </section>
  );
}
