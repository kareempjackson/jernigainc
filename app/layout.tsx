import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Primary. Titles, quotes, big numbers.
const hedvig = localFont({
  src: "../public/fonts/Hedvig_Letters_Serif/HedvigLettersSerif-Regular-VariableFont_opsz.ttf",
  variable: "--font-hedvig",
  weight: "400",
  display: "swap",
});

// Secondary. Body, UI, eyebrows, buttons.
const inter = localFont({
  src: [
    {
      path: "../public/fonts/Inter/Inter-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/Inter/Inter-Italic-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const OG_IMAGE = "/Jernigan_OG_1200x630.gif";

export const metadata: Metadata = {
  title: "Jernigan & Associates",
  description:
    "Psychological and educational consulting since 2008. Jernigan & Associates turns psychological and educational science into systems that perform.",
  // The picture shown when a link to the site is shared. Pages set their own
  // title and description; all of them share this image.
  openGraph: {
    type: "website",
    siteName: "Jernigan & Associates",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Jernigan & Associates",
        type: "image/gif",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hedvig.variable} ${inter.variable} h-full antialiased`}
      // <html> gains attributes before React loads (the entrance's data-intro).
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
