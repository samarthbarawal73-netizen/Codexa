import Link from "next/link";

import { footerNav, socialLinks } from "@/config/nav";
import { siteConfig } from "@/config/site";

/**
 * Renders config/nav.ts's footerNav sections as columns, plus a brand
 * column (name, description, social icons). Adding a footer section is a
 * config change, not a component change — see src/config/nav.ts.
 */
export function FooterColumns() {
  return (
    <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
      <div className="col-span-2 flex flex-col gap-4">
        <span className="font-display text-lg font-semibold">{siteConfig.name}</span>
        <p className="max-w-xs text-sm text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="flex gap-3 pt-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>

      {footerNav.map((section) => (
        <div key={section.title} className="flex flex-col gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {section.title}
          </span>
          <ul className="flex flex-col gap-2">
            {section.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
