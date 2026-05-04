import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewReply AI — AI-Powered Google Review Responses",
  description: "Generate personalized, brand-voice responses to your Google My Business reviews in seconds. Handle negative reviews diplomatically with AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3aa82bd7-38c5-41c1-8478-007333d8329b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
