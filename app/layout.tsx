import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Димаш Ракишев — ML-инженер",
  description:
    "Димаш Ракишев: ML-инженер и PhD-студент по искусственному интеллекту. Компьютерное зрение, медицинский ИИ, LLM и агенты.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Unbounded:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
