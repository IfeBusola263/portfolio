import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Busola Ogunbayo | Full-Stack Engineer & AI Platform Builder',
  description:
    'Portfolio of Busola Ogunbayo — Full-Stack Engineer specializing in React, React Native, Python, and Node.js. Building production-grade mobile apps and AI-powered platforms.',
  keywords: [
    'Busola Ogunbayo',
    'Full-Stack Engineer',
    'React Native Developer',
    'AI Platform Builder',
    'Mobile App Developer',
    'Node.js',
    'Python',
    'React',
    'Next.js',
  ],
  authors: [{ name: 'Busola Ogunbayo' }],
  openGraph: {
    title: 'Busola Ogunbayo | Full-Stack Engineer & AI Platform Builder',
    description:
      'Building production-grade mobile apps and AI-powered platforms with React, React Native, Python, and Node.js.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Busola Ogunbayo | Full-Stack Engineer & AI Platform Builder',
    description:
      'Building production-grade mobile apps and AI-powered platforms.',
    creator: '@patrickabbey8',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
