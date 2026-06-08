import Image from 'next/image';

import type { FeaturedDish } from './content';

type MenuSectionProps = {
  dishes: FeaturedDish[];
  smallPlates: string[];
};

export function MenuSection({ dishes, smallPlates }: MenuSectionProps) {
  return (
    <section id="menu" className="section">
      <div className="section-heading">
        <p className="eyebrow">Signature Menu</p>
        <h2>招牌韩味</h2>
      </div>

      <div className="dish-grid">
        {dishes.map((dish) => (
          <article key={dish.name} className="dish-card">
            <div className="dish-image">
              <Image
                fill
                src={dish.image}
                alt={dish.name}
                sizes="(max-width: 820px) 100vw, 33vw"
                className="dish-img"
              />
            </div>
            <div className="dish-body">
              <div>
                <p>{dish.korean}</p>
                <h3>{dish.name}</h3>
              </div>
              <strong>{dish.price}</strong>
              <span>{dish.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="small-plates" aria-label="更多小食">
        {smallPlates.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
