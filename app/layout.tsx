import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Handoff Code Generator",
  description: "Generate production-ready React components from Figma designs instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="717f035b-3565-4444-9902-5cff980a970c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
