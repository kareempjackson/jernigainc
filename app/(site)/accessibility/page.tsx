import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getAccessibility } from "@/sanity/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getAccessibility()).seo;
}

export default async function AccessibilityPage() {
  return <LegalPage crumb="Accessibility" href="/accessibility" content={await getAccessibility()} />;
}
