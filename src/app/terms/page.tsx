import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms | Unwaste for Marketing", robots: { index: false } };

export default function TermsPage() {
  return <LegalPage title="Terms" />;
}
