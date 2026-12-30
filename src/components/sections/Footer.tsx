import { cacheLife } from "next/cache";
import { BackToTop } from "@/components/ui/BackToTop";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { portfolio } from "@/data/portfolio";

const { profile, socials } = portfolio;

/** Cached so the page stays fully static; refreshes daily so the year rolls over. */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-subtle">
          © {year} {profile.name}. Built with Next.js & Framer Motion.
        </p>
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.platform}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex size-9 items-center justify-center rounded-full text-subtle transition-colors hover:text-fg"
            >
              <SocialIcon platform={s.platform} size={16} />
            </a>
          ))}
          <span className="mx-1 h-5 w-px bg-line" aria-hidden />
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
