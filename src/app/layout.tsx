import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { PROFILE_LINKS } from '@/data/portfolio';
import './globals.css';

const pageTitle = 'Datla Akshaya — Computer Science Student and Full-Stack Developer';
const pageDescription =
  'Datla Akshaya is a third-year B.Tech Computer Science student at KL University. This portfolio covers full-stack projects in Java and Spring Boot, coursework, and coding profiles.';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Datla Akshaya',
  jobTitle: 'Computer Science Student',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'KL University',
  },
  sameAs: PROFILE_LINKS.map((profile) => profile.href),
};

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  applicationName: 'Datla Akshaya',
  authors: [{ name: 'Datla Akshaya' }],
  creator: 'Datla Akshaya',
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'website',
    locale: 'en_IN',
    siteName: 'Datla Akshaya',
  },
  twitter: {
    card: 'summary',
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#080c12',
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={inter.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
