import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getPrivacy } from "@/sanity/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return (await getPrivacy()).seo;
}

export default async function PrivacyPage() {
  return <LegalPage crumb="Privacy" href="/privacy" content={await getPrivacy()} />;
}
