import type { Metadata, Viewport } from "next";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/800.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"
  ),
  title: { default: "Pink Sugar Coffee · Sparks, NV", template: "%s · Pink Sugar Coffee" },
  description:
    "Pink Sugar Coffee — a pink floral coffee trailer at 1923 Prater Way in Sparks, NV. Espresso, matcha, cereal drinks and a new themed menu every month.",
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "Pink Sugar Coffee",
    description: "Your local caffeine dealers — 1923 Prater Way, Sparks, NV.",
    images: ["/images/trailer-side.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#f7a8c8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
