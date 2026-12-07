import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Unwaste for Marketing", robots: { index: false } };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" />;
}
