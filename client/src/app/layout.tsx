import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import React from "react";
import {Footer } from "../components/Footer";
import Header from "../components/Header";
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
  title: "FreshMeal – Dịch vụ cung cấp các bữa ăn tươi ngon giao tận nơi tại Đà Nẵng",
  description: "Đặt gói  ăn Eat Clean/Keto/Gym, giao tận nơi nhanh chóng. Đối tác bếp uy tín, thanh toán an toàn.",
  metadataBase: new URL('https://freshmeal.local'),
  openGraph: {
    title: 'FreshMeal – Gói ăn tươi ngon giao tận nơi tại Đà Nẵng',
    description: 'Đặt gói ăn Eat Clean/Keto/Gym, giao tận nơi nhanh chóng. Đối tác bếp uy tín, thanh toán an toàn.',
    url: 'https://freshmeal.local',
    siteName: 'FreshMeal',
    type: 'website',
    locale: 'vi_VN',
  },
  alternates: {
    canonical: 'https://freshmeal.local',
  },
  icons: {
    icon: '/favicon.ico',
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
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
