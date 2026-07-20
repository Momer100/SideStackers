// Canonical local-pricing data for the VA geo pages
// (/rates/virtual-assistant/[location]). Single source of truth shared by the
// route, the sitemap, and the SEO submission/index scripts so the URL set
// never drifts. Add a city here and it is automatically routed, added to the
// sitemap, and submitted for indexing.

export interface VaGeoData {
    name: string;
    state: string;
    baseMultiplier: number;
    costOfLiving: string;
    localDemand: string;
    medianWageBase: number;
}

export const vaGeoDatabase: Record<string, VaGeoData> = {
    'new-york': { name: 'New York City', state: 'NY', baseMultiplier: 1.25, costOfLiving: 'Very High', localDemand: 'High (Agency, Finance, Media)', medianWageBase: 65000 },
    'los-angeles': { name: 'Los Angeles', state: 'CA', baseMultiplier: 1.20, costOfLiving: 'Very High', localDemand: 'High (Entertainment, Tech, E-commerce)', medianWageBase: 62000 },
    'san-francisco': { name: 'San Francisco', state: 'CA', baseMultiplier: 1.30, costOfLiving: 'Extremely High', localDemand: 'Very High (Tech Startups, VC)', medianWageBase: 75000 },
};

/** Location slugs, e.g. ['new-york', 'los-angeles', 'san-francisco']. */
export const vaGeoLocations = Object.keys(vaGeoDatabase);
