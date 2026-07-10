import './globals.css';
import Script from 'next/script';
import ScrollReveal from '@/components/ScrollReveal';

import { COMPANY_NAME, PHONE_DIGITS, SITE_DOMAIN, SITE_URL } from '@/lib/site';

export const metadata = {
  title: `Best Packers and Movers Services In India - ${COMPANY_NAME}`,
  description: `${COMPANY_NAME} is the best packers and movers services provider company in India. We deal in local, international, transportation, and warehouse services.`,
  keywords: 'best packers and movers services in India, top packers and movers, packers and movers near me, Hire world\'s best packers and movers, Hire affordable packers and movers',
  verification: {
    google: 'pJNt4Fl6Rbz7FIVuXzjpBl3fzM6_kPO7qFMwPbp_g9c',
    other: {
      'p:domain_verify': 'db1ee447dc8e6ecb08c44babcb4da4dd',
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    title: `Best Packers and Movers Services In India - ${COMPANY_NAME}`,
    description: `${COMPANY_NAME} is the best packers and movers services provider company in India. We deal in local, international, transportation, and warehouse services.`,
    url: SITE_URL,
    siteName: COMPANY_NAME,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="shortcut icon" type="image/ico" href="/img/safelineLogo.webp" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans:400,300,700,800&amp;subset=latin,latin-ext" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/css/normalize.css" />
        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/stellarnav.min.css" />
        <link rel="stylesheet" href="/css/owl.carousel.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossOrigin="anonymous" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet" />
        <link href="/style.css" rel="stylesheet" />
        <link href="/css/responsive.css" rel="stylesheet" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossOrigin="anonymous" strategy="afterInteractive" />
        <Script src="/js/vendor/jquery-1.12.4.min.js" strategy="beforeInteractive" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js" strategy="afterInteractive" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": COMPANY_NAME,
              "image": `https://${SITE_DOMAIN}/img/safelineLogo.webp`,
              "@id": "",
              "url": SITE_URL,
              "telephone": PHONE_DIGITS,
              "priceRange": "INR",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Behind Olympic Complex",
                "addressLocality": "Jaipur",
                "addressRegion": "Rajasthan",
                "postalCode": "302001",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 26.9124,
                "longitude": 75.7873
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            })
          }}
        />
      </head>
      <body className="home-three">
        {/* GTM Noscript */}
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
