import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Busola Ogunbayo | Lead Full-Stack, Mobile & iOS Engineer',
  description:
    'Portfolio of Busola Ogunbayo — Lead Software Engineer specializing in React Native, Native iOS (SwiftUI), Next.js, Node.js, Python, scalable media/payment platforms, MCP integrations, structured LLM systems, and on-device/local AI.',
  keywords: [
    'Busola Ogunbayo',
    'Lead Software Engineer',
    'Full-Stack Engineer',
    'React Native Developer',
    'iOS Developer',
    'SwiftUI',
    'Swift',
    'AI Platform Builder',
    'LLM SDKs',
    'MCP',
    'Model Context Protocol',
    'Structured AI',
    'Core ML',
    'Ollama',
    'Local LLMs',
    'AI-Native Engineering',
    'Mobile App Developer',
    'TypeScript',
    'Node.js',
    'Python',
    'React',
    'Next.js',
    'Turborepo',
    'Prisma',
  ],
  authors: [{ name: 'Busola Ogunbayo' }],
  openGraph: {
    title: 'Busola Ogunbayo | Lead Full-Stack, Mobile & iOS Engineer',
    description:
      'Building production-grade cross-platform & native iOS apps, full-stack monorepo platforms, structured LLM workflows, MCP integrations, and on-device/local AI.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Busola Ogunbayo | Lead Full-Stack, Mobile & iOS Engineer',
    description:
      'Lead Full-Stack & Mobile Engineer — React Native, SwiftUI, TypeScript, Node.js, Python, LLM SDKs, MCP, Structured AI & Ollama.',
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
