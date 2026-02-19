import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BookedJobs — Home Service Growth Systems",
    template: "%s | BookedJobs",
  },
  description: "Booked-Jobs Systems deliver SEO, automations, and review engines purpose-built for HVAC, plumbing, roofing, electrical, and restoration companies.",
  keywords: ["home service marketing", "HVAC leads", "plumbing marketing", "roofing SEO", "electrical contractor marketing", "restoration lead generation"],
  openGraph: {
    type: "website",
    siteName: "BookedJobs",
    title: "BookedJobs — Home Service Growth Systems",
    description: "SEO, automations, and review engines purpose-built for home service companies.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
