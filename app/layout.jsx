import './globals.css';

export const metadata = {
  title: 'Nilakshi & Kabilan',
  description: 'You are invited to the wedding of Nilakshi and Kabilan on 24 April 2027 at Nallur, Jaffna, Sri Lanka.',
  openGraph: {
    type: 'website',
    title: 'Nilakshi & Kabilan',
    description: 'திருமண அழைப்பிதழ் · 24 April 2027 · Nallur, Jaffna',
    images: [{ url: '/assets/wedding.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/assets/rosette.svg', apple: '/assets/icon.png' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#2e0813',
};

const noscriptCss = `.gate,.skip,.sanctum,.shloka,#bloomCanvas,.bloom-line{display:none!important}.temple-img,.shubh,.hn,.rv,.rite-body>*,.tablet-art{opacity:1!important;transform:none!important;clip-path:none!important}.idol{transform:translate(-50%,-50%) scale(var(--s))!important}.idol-art{opacity:1!important;filter:none!important}.bloom{height:auto!important}.bloom-pin{position:static!important;height:auto!important}.bloom-static{display:block!important}html.locked,html.locked body{overflow:auto!important;height:auto!important}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="locked" data-stage="gate" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" type="image/webp" fetchPriority="high" href="/assets/doors.webp" />
        <link rel="preload" as="image" type="image/webp" fetchPriority="high" href="/assets/ganesh.webp" />
        <link rel="preload" as="image" type="image/webp" fetchPriority="high" href="/assets/sunset.webp" />
        <noscript><style dangerouslySetInnerHTML={{ __html: noscriptCss }} /></noscript>
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
