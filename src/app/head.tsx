export default function Head() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SideStackers",
    "url": "https://www.sidestackers.com",
    "description": "Free tools and guides for freelancers and side hustlers"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
