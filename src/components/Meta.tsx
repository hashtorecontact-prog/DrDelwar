import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface MetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  keywords?: string[];
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
  publishedTime?: string;
  author?: string;
}

const DEFAULT_IMAGE = '/assets/aistudio/Dr_MHM_Delwar_Portrait_2_8700c491.png';
const BASE_URL = 'https://drmhmdelwar.com';
const SITE_NAME = 'Prof. Dr. M. H. M. Delwar Hossain | Medical Portfolio';

export default function Meta({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = DEFAULT_IMAGE,
  keywords = [
    'Prof Dr M H M Delwar Hossain',
    'Brig Gen Retd Dr Delwar Hossain',
    'Best Anesthesiologist Dhaka',
    'Pain Management Specialist Bangladesh',
    'Critical Care ICU Specialist Dhaka',
    'Universal Medical College Hospital ICU',
    'Ibn Sina Dhanmondi Anesthesiologist',
    'Maxillary Nerve Block Dhaka',
    'Pre-anesthesia evaluation',
    'Chronic pain treatment Dhaka'
  ],
  schema,
  publishedTime,
  author = 'Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain'
}: MetaProps) {
  const location = useLocation();
  const currentPath = canonicalPath || location.pathname;
  const canonicalUrl = `${BASE_URL}${currentPath === '/' ? '' : currentPath}`;
  const fullImageUrl = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;

  // Default Physician & Medical Practice Schema.org
  const defaultPhysicianSchema = {
    '@context': 'https://schema.org',
    '@type': ['Physician', 'MedicalBusiness'],
    name: 'Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain',
    url: BASE_URL,
    image: `${BASE_URL}${DEFAULT_IMAGE}`,
    telephone: '+8801718146276',
    email: 'contact@drmhmdelwar.com',
    medicalSpecialty: [
      'Anesthesia',
      'PainMedicine',
      'CriticalCare',
      'PediatricAnesthesia',
      'CardiothoracicAnesthesia'
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Combined Military Hospital (CMH)'
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Bangladesh College of Physicians and Surgeons (FCPS, MCPS)'
      }
    ],
    jobTitle: 'Chief Consultant (ICU) & Senior Anesthesiologist',
    worksFor: {
      '@type': 'MedicalOrganization',
      name: 'Universal Medical College Hospital Ltd.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '74G/75, Peacock Square, New Airport Road',
        addressLocality: 'Dhaka',
        postalCode: '1215',
        addressCountry: 'BD'
      }
    },
    address: [
      {
        '@type': 'PostalAddress',
        name: 'Ibn Sina Diagnostic Center Dhanmondi',
        streetAddress: 'House #48, Road #9/A, Dhanmondi',
        addressLocality: 'Dhaka',
        postalCode: '1209',
        addressCountry: 'BD'
      },
      {
        '@type': 'PostalAddress',
        name: 'Universal Medical College Hospital Ltd.',
        streetAddress: '74G/75, Peacock Square, New Airport Road',
        addressLocality: 'Dhaka',
        postalCode: '1215',
        addressCountry: 'BD'
      },
      {
        '@type': 'PostalAddress',
        name: 'Mahmuda Medical & Dental Center',
        streetAddress: 'House 1090 (1st Floor), Road 6/A Avenue 8, Mirpur DOHS',
        addressLocality: 'Dhaka',
        addressCountry: 'BD'
      }
    ]
  };

  const finalSchema = schema || defaultPhysicianSchema;

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:alt" content="Prof. Dr. M. H. M. Delwar Hossain" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />

      {/* Article Specific Tags */}
      {publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {author && <meta property="article:author" content={author} />}

      {/* Geo Location Tags for Local Medical Search */}
      <meta name="geo.region" content="BD-13" />
      <meta name="geo.placename" content="Dhaka" />
      <meta name="geo.position" content="23.750868;90.374526" />
      <meta name="ICBM" content="23.750868, 90.374526" />

      {/* Structured Data (Schema.org JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(finalSchema)}
      </script>
    </Helmet>
  );
}
