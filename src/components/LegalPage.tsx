import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./ui";

/** Minimal shell for legal pages. Replace the placeholder text with your real policy. */
export function LegalPage({ title }: { title: string }) {
  return (
    <main className="py-16 md:py-24">
      <Container className="max-w-[720px]">
        <Link href="/" className="inline-block rounded-md" aria-label="Back to Unwaste for Marketing">
          <Logo idSuffix="legal" />
        </Link>
        <h1 className="mt-10 text-[32px] font-bold md:text-[40px]">{title}</h1>
        <p className="mt-4">[{title} text to be added by NovaSphere.]</p>
      </Container>
    </main>
  );
}
