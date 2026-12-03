import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { siteLabels } from '../content/labels';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import './tailwind.input.css';

const image = { url: site.url ? `${site.url}/og.png` : asset('/og.png'), width: 1200, height: 630, alt: 'Engraving of a delicatessen cheese and charcuterie board' };
export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: { type: 'website', siteName: site.name, title: site.name, description: site.description, images: [image] },
  twitter: { card: 'summary_large_image', images: [image] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-GB" suppressHydrationWarning>
    <head><ThemeScript/></head>
    <body><ThemeProvider>
      <a className="skip-link" href="#main">{siteLabels.skip}</a>
      <SiteHeader/><main id="main" tabIndex={-1}>{children}</main><SiteFooter/>
    </ThemeProvider></body>
  </html>;
}
