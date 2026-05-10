/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export const SEO: React.FC<SEOProps> = ({ 
  title = "Dr. Joon’s Dental Clinic | Best Dental Clinic in Rohini, Delhi",
  description = "Dr. Joon’s Dental Clinic in Rohini, Delhi offers advanced dental care, smile makeovers, cosmetic dentistry, and trusted treatment.",
  canonical = "https://drjoon.com"
}) => {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": ["DentalClinic", "LocalBusiness", "MedicalOrganization"],
    "name": "Dr. Joon’s Dental Clinic",
    "image": "https://lh3.googleusercontent.com/d/1cA4VkRijT0mDg0AK5-PiDNwo3naYR8s7",
    "description": "Premium dental care clinic in Rohini, Delhi offering cosmetic dentistry, implants, and orthodontics.",
    "@id": "https://drjoon.com",
    "url": "https://drjoon.com",
    "telephone": "+91-98715-60059",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Flat No. 2, Pocket C, 12, Sector 3, Sector 3C",
      "addressLocality": "Rohini",
      "addressRegion": "New Delhi, Delhi",
      "postalCode": "110085",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.7153,
      "longitude": 77.1000
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "09:30",
        "closes": "12:30"
      }
    ],
    "sameAs": [
      "https://facebook.com/drjoonsdentalclinic",
      "https://instagram.com/drjoonsdentalclinic"
    ]
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
    </Helmet>
  );
};
