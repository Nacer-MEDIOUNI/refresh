import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/app/contexts/ThemeContext";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Refresh - Design Engineer Fundamentals",
  description:
    "Structured refresh for design engineers and frontend professionals. Practical modules on Semantic HTML, Accessibility, SEO, Performance, and UX Principles.",
  keywords: ["design engineer", "frontend", "fundamentals", "accessibility", "SEO", "performance", "UX"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <ThemeProvider>
          <Navbar />
          {/* Contained layout with side borders */}
          <div
            className="min-h-screen max-w-site w-full mx-auto border-x relative flex flex-col"
            style={{ borderColor: "var(--border-primary)" }}
          >
            {/* Pattern side gutters on large screens */}
            <div
              className="hidden lg:block absolute h-full w-20 -left-20 top-0 pattern-background border-l"
              style={{ borderColor: "var(--border-primary)" }}
            />
            <div
              className="hidden lg:block absolute h-full w-20 -right-20 top-0 pattern-background border-r"
              style={{ borderColor: "var(--border-primary)" }}
            />

            <main className="pt-nav flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
