import type { NavLink } from './content';

type SiteNavProps = {
  brandLabel: string;
  brandMark: string;
  links: NavLink[];
};

export function SiteNav({ brandLabel, brandMark, links }: SiteNavProps) {
  return (
    <nav className="nav">
      <a className="brand" href="#top" aria-label={`${brandLabel}首页`}>
        <span className="brand-mark">{brandMark}</span>
        <span>{brandLabel}</span>
      </a>
      <div className="nav-links" aria-label="页面导航">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
