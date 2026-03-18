import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RepairKaro — Premium Mobile Repair at Your Doorstep",
  description:
    "India's most trusted doorstep mobile repair service. Expert technicians, genuine parts, and same-day service. Book your repair now.",
  keywords: "mobile repair, doorstep repair, screen repair, battery replacement, RepairKaro",
  authors: [{ name: "RepairKaro" }],
  openGraph: {
    title: "RepairKaro — Premium Mobile Repair at Your Doorstep",
    description:
      "India's most trusted doorstep mobile repair service. Expert technicians, genuine parts, and same-day service.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
