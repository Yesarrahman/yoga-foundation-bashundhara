import { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

const Layout = ({
  children,
  title = 'YFB Yoga Foundation Bashundhara | Yoga Center in Dhaka',
  description = 'YFB Yoga Foundation Bashundhara is a yoga & meditation center in Bashundhara, Dhaka offering daily yoga, freehand exercise, and mental wellness programs.',
  keywords = 'Yoga Center in Dhaka, Yoga in Bashundhara, Meditation Center Dhaka, Free Yoga Classes Bangladesh',
  canonicalUrl = 'https://yfb-yoga.com',
}: LayoutProps) => {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'HealthClub',
    name: 'YFB Yoga Foundation Bashundhara',
    description: 'Yoga Freehand Exercise and Meditation (YFM) is a complimentary health awareness exercise club in Bashundhara, Dhaka. We provide daily yoga, freehand exercise, and meditation sessions led by an expert yoga mentor to promote physical and mental well-being.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '21 Afroza Begum Road, Block-I',
      addressLocality: 'Bashundhara R/A',
      addressRegion: 'Dhaka',
      addressCountry: 'BD',
    },
    telephone: '+8801716850590',
    areaServed: 'Dhaka',
    url: canonicalUrl,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '06:00',
      closes: '08:00',
    },
    priceRange: 'Free',
    image: `${canonicalUrl}/og-image.jpg`,
    sameAs: [],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_BD" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        
        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
