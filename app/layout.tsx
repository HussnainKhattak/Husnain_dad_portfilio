import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Husnain Dad — Full Stack Web Developer',
  description:
    'Personal portfolio of Husnain Dad, a Full Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, Express, MongoDB, and modern web application development.',
  keywords: [
    'Husnain Dad',
    'Full Stack Web Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'Frontend Developer',
    'Backend Developer',
    'Software Engineer Portfolio',
  ],
  authors: [{ name: 'Husnain Dad', url: 'https://github.com/HussnainKhattak' }],
  creator: 'Husnain Dad',
  openGraph: {
    title: 'Husnain Dad — Full Stack Web Developer',
    description:
      'I build modern, responsive, and scalable web applications with clean code and user-focused design.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Husnain Dad Portfolio',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
