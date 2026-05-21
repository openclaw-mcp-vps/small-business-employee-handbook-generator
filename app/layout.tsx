import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Handbook Generator | Compliant Handbooks by State",
  description: "Generate compliant employee handbooks customized for your state, industry, and business size. Built for small business owners and HR managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4744f54f-4ee7-43b0-a189-8fe0f00aeed6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
