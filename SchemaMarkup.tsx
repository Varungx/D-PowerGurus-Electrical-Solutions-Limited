export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "name": "D’ Power Gurus Electrical Solutions Ltd",
    "image": "https://dpowergurus.com/logo.png",
    "@id": "https://dpowergurus.com",
    "url": "https://dpowergurus.com",
    "telephone": "+18687853689",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "",
      "addressLocality": "Port of Spain",
      "addressRegion": "Trinidad",
      "postalCode": "",
      "addressCountry": "TT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 10.6549,
      "longitude": -61.5019
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "17:00"
    },
    "sameAs": [
      "https://facebook.com/dpowergurus",
      "https://instagram.com/dpowergurus"
    ],
    "priceRange": "$$"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
