import allImages from '../data/allImages'

export const packages = [
  {
    id: 1,
    number: '01',
    name: 'Budget Package',
    category: 'Essential Wedding Collection',
    price: '₹77,777',
    coverage: '1 Day Coverage',
    image: `${allImages.packagesImages.budgetPackageImage}`,
    description:
      'A beautiful collection designed to capture the most precious moments of your wedding celebration.',

    features: [
      '1 Candid Photographer',
      '1 Traditional Photographer',
      '1 Cinematic Videographer',
      '1 Traditional Videographer',
      '12 × 36 Premium Wedding Album',
      '50 Sheets Premium Album',
      '100+ Edited Photographs',
      '30 Minutes Full Wedding Film',
    ],

    extras: [
      '2–3 Minutes Highlight Teaser',
      'Drone Coverage (Subject to Permissions)',
    ],

    featured: false,
  },

  {
    id: 2,
    number: '02',
    name: 'Premium Package',
    category: 'Signature Wedding Collection',
    price: '₹1,20,000',
    coverage: '3 Functions Coverage',
    image: `${allImages.packagesImages.premiumPackageImage}`,
    description:
      'A thoughtfully curated experience for couples who want their wedding story captured with creativity and elegance.',

    features: [
      '1 Candid Photographer',
      '1 Traditional Photographer',
      '1 Cinematic Videographer',
      '1 Traditional Videographer',
      '14 × 40 NTR Wedding Album',
      '50 Sheets Premium Album',
      '200+ Edited Photographs',
      'Full Wedding Film',
      'Highlight Wedding Teaser',
    ],

    extras: [
      '1 Instagram Reel',
      'Drone Coverage (Subject to Permissions)',
    ],

    featured: true,
  },

  {
    id: 3,
    number: '03',
    name: 'Luxury Package',
    category: 'Grand Wedding Collection',
    price: '₹1,60,000',
    coverage: 'Full Multi-Day Coverage',
    image: `${allImages.packagesImages.luxuryPackageImage}`,
    description:
      'An elevated wedding filmmaking and photography experience for celebrations that deserve extraordinary storytelling.',

    features: [
      '2 Candid Photographers',
      '2 Traditional Photographers',
      '2 Videographers',
      '1 Dedicated Drone Operator',
      '14 × 40 NTR Wedding Album',
      'Mini Wedding Album',
      '50 Sheets Premium Album',
      '300+ Edited Photographs',
      'Full Wedding Film',
      'Highlight Wedding Teaser',
    ],

    extras: [
      '3 Instagram Reels',
      'Drone Coverage Included (Subject to Permissions)',
      'Live Streaming (Multi-Camera Setup)',
      'LED Wall & Crane (If Required)',
    ],

    featured: false,
  },
]
