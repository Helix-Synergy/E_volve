import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url }) => {
  const siteTitle = 'E-Volve | Digital Abstract Archives for Global Science, Pharma & Technology Conferences';
  const fullTitle = title ? `${title} | E-Volve` : siteTitle;
  const defaultDescription = 'Explore E-Volve, a comprehensive digital archive of research abstracts from global conferences in science, pharmaceuticals, and technology. Access, discover, and share cutting-edge research.';
  const defaultKeywords = 'science conferences, pharma technology, global research abstracts, E-Volve digital archive, academic journals, research papers';
  const siteUrl = 'https://e-volve.com'; // Replace with actual production URL when known

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
};

export default SEO;
