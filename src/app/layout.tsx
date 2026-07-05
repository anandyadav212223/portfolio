import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://anandyadav.dev'),
  title: 'Anand Yadav — .NET Developer',
  description:
    'Portfolio of Anand Yadav, .NET Developer building clean, scalable web applications with C#, ASP.NET Core and modern frontend technologies.',
  keywords: [
    '.NET Developer',
    'C# Developer',
    'ASP.NET Core',
    'Full Stack Developer',
    'Web Developer Lucknow',
  ],
  authors: [{ name: 'Anand Yadav' }],
  openGraph: {
    title: 'Anand Yadav — .NET Developer',
    description: '.NET Developer building clean, scalable web applications.',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased bg-bg text-ink">{children}</body>
    </html>
  );
}
