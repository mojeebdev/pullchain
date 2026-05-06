import type { Metadata } from "next";
import "./countdown.css";

export const metadata: Metadata = {
  title: "PullChain — Build Timeline",
  description: "Live build journey of PullChain on Base",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0A0A0A] text-white antialiased">
        {children}
      </body>
    </html>
  );
}