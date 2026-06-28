import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "WeAccommodate — Find Student Housing Near Your University",
  description: "Nigeria's premier student accommodation platform. Find verified rooms, self-contains, and flats near FUTO, UNILAG, UI, UniAbuja, and 100+ other universities.",
  keywords: ["student accommodation Nigeria", "university housing", "FUTO hostel", "UNILAG accommodation", "student rooms Nigeria"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-theme="dark">
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
