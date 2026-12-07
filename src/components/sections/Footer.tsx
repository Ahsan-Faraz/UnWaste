import { ArrowRight } from "lucide-react";
import { cacheLife } from "next/cache";
import { isConfigured, siteConfig } from "@/config/site";
import { CtaLink } from "../CtaLink";
import { Logo } from "../Logo";
import { Container } from "../ui";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-ink-700 underline-offset-4 transition-colors hover:text-brand-700 hover:underline";

export async function Footer() {
  const year = await currentYear();
  const email = siteConfig.contactEmail;
  const contactHref = isConfigured(email) ? `mailto:${email}` : "#";

  return (
    <footer className="relative overflow-hidden border-t border-line bg-white pt-14 md:pt-20">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <Logo idSuffix="footer" />
            <p className="mt-4 text-[15px] text-body">
              Unwaste for Marketing is a service by {siteConfig.company} (
              <a href={siteConfig.companyUrl} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-700" target="_blank" rel="noopener">
                {siteConfig.companyDomain}
              </a>
              )
            </p>
          </div>
          <CtaLink location="final_cta" className="group self-start md:self-auto">
            Get My Free Audit
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
          </CtaLink>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <li>
                <a href={siteConfig.privacyUrl} className={linkClass}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href={siteConfig.termsUrl} className={linkClass}>
                  Terms
                </a>
              </li>
              <li>
                <a href={contactHref} className={linkClass}>
                  Contact
                </a>
              </li>
              <li>
                <a href={contactHref} className={linkClass}>
                  {email}
                </a>
              </li>
            </ul>
          </nav>
          <p>
            &copy; {year} {siteConfig.company}
          </p>
        </div>
      </Container>

      {/* Giant see-through wordmark */}
      <div aria-hidden="true" className="pointer-events-none mt-10 select-none md:mt-8">
        <p
          className="-mb-[0.08em] text-center font-display text-[22vw] leading-[0.85] font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,var(--brand-700)_22%,transparent)] [background-clip:text] [-webkit-background-clip:text] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-500)_30%,transparent)_0%,color-mix(in_srgb,var(--brand-500)_4%,transparent)_80%)] min-[1440px]:text-[320px]"
        >
          Unwaste
        </p>
      </div>
    </footer>
  );
}
