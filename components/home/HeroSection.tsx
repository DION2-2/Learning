import type { CtaLink } from './content';

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions: CtaLink[];
  openStatus: string;
  hours: string;
  address: string;
};

export function HeroSection({
  eyebrow,
  title,
  description,
  actions,
  openStatus,
  hours,
  address,
}: HeroSectionProps) {
  return (
    <section id="top" className="hero">
      <div className="hero-media" aria-hidden="true" />

      <div className="hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-copy">{description}</p>
        <div className="hero-actions">
          {actions.map((action) => (
            <a
              key={action.href}
              className={action.variant === 'primary' ? 'primary-btn' : 'secondary-btn'}
              href={action.href}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>

      <aside className="open-card" aria-label="营业信息">
        <span>{openStatus}</span>
        <strong>{hours}</strong>
        <p>{address}</p>
      </aside>
    </section>
  );
}
