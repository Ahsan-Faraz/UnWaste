import { cacheLife } from "next/cache";
import { isConfigured, siteConfig } from "@/config/site";
import { Logo } from "../Logo";
import { Container } from "../ui";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const email = siteConfig.contactEmail;
  const contactHref = isConfigured(email) ? `mailto:${email}` : "#";

  return (
    <footer className="border-t border-line bg-white pt-12 pb-28 md:pb-12">
      <Container className="flex flex-col items-center gap-4 text-center text-sm text-muted">
        <Logo idSuffix="footer" />
        <p>
          Unwaste for Marketing is a service by {siteConfig.company} (
          <a
            href={siteConfig.companyUrl}
            className="text-ink-700 underline underline-offset-2 hover:text-emerald-700"
            target="_blank"
            rel="noopener"
          >
            {siteConfig.companyDomain}
          </a>
          )
        </p>
        <nav aria-label="Legal">
          <ul className="flex items-center gap-2">
            <li>
              <a href={siteConfig.privacyUrl} className="text-ink-700 underline-offset-2 hover:underline">
                Privacy Policy
              </a>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <a href={siteConfig.termsUrl} className="text-ink-700 underline-offset-2 hover:underline">
                Terms
              </a>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <a href={contactHref} className="text-ink-700 underline-offset-2 hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <p>
          <a href={contactHref} className="text-ink-700 underline-offset-2 hover:underline">
            {email}
          </a>
        </p>
        <p>
          &copy; {year} {siteConfig.company}
        </p>
      </Container>
    </footer>
  );
}
