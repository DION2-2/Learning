import Image from 'next/image';

import type { StoryFact } from './content';

type StorySectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  facts: StoryFact[];
};

export function StorySection({ eyebrow, title, description, image, facts }: StorySectionProps) {
  return (
    <section id="story" className="story">
      <div className="story-image" aria-hidden="true">
        <Image
          fill
          src={image}
          alt=""
          sizes="(max-width: 820px) 100vw, 45vw"
          className="story-img"
        />
      </div>

      <div className="story-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <dl>
          {facts.map((fact) => (
            <div key={fact.title}>
              <dt>{fact.title}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
