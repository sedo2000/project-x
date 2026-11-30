import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROJECT X — اصنع مشروعك بالذكاء الاصطناعي",
  description: "مصنع ذكي لإنشاء بوتات تلجرام وتطبيقات Mini Apps ومواقع الويب."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}