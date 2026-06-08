import type { QuickInfoItem } from './content';

type QuickInfoSectionProps = {
  items: QuickInfoItem[];
};

export function QuickInfoSection({ items }: QuickInfoSectionProps) {
  return (
    <section className="quick-info" aria-label="餐厅亮点">
      {items.map((item) => (
        <div key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}
