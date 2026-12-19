import React from "react";

const SITE_URL = "https://osics.in";

const SEO = ({
  title,
  description,
  path = "/",
  image,
  structuredData,
  noIndex = false,
}) => {
  const canonicalUrl = new URL(path, SITE_URL).href;

  const imageUrl = image
    ? new URL(image, SITE_URL).href
    : null;

  return (
    <>
      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content={noIndex ? "noindex, follow" : "index, follow"}
      />

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="OSICS Group" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_IN" />

      {imageUrl && (
        <meta property="og:image" content={imageUrl} />
      )}

      {/* Social Media Metadata */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {imageUrl && (
        <meta name="twitter:image" content={imageUrl} />
      )}

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
        </script>
      )}
    </>
  );
};

export default SEO;