import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getTerms } from "@/sanity/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getTerms()).seo;
}

export default async function TermsPage() {
  return <LegalPage crumb="Terms" href="/terms" content={await getTerms()} />;
}
