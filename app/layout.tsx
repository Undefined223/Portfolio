import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Majd Belaidi | Full Stack Developer Portfolio",
  description:
    "Portfolio of Majd Belaidi, a Full Stack Developer skilled in React, Next.js, Node.js, Express, MongoDB, and MySQL. Explore my projects in web development, mobile apps, and e-commerce solutions.",
  keywords: [
    "Majd Belaidi",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "MySQL",
    "Web Development",
    "Mobile Development",
    "Portfolio",
    "Software Developer",
    "Freelance Developer",
    "Tunisia Developer",
  ],
  authors: [{ name: "Majd Belaidi" }],
  openGraph: {
    title: "Majd Belaidi | Full Stack Developer Portfolio",
    description:
      "Discover the work of Majd Belaidi — Full Stack Developer specializing in React, Next.js, Node.js, Express, and database-driven web applications.",
    siteName: "Majd Belaidi Portfolio",
  
    locale: "en_US",
    type: "website",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
