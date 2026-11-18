export const contact = {
  address: ['6 Sunninghill Office Park, 1 Peltier Drive', 'Sunninghill, Sandton, Gauteng, 2191'],
  phone: '010 157 1003',
  email: 'info@mohavi.group',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Businesses', to: '/businesses' },
  { label: 'Contact Us', to: '/contact' },
]

// variant: circle = round crest + arrow, fus = rectangular logo + button, brand = free logo + button
export const businesses = [
  { name: 'Mohavi Tech', key: 'tech', variant: 'circle', blurb: ['Technology solutions', 'and digital innovation', 'for a connected future.'] },
  { name: 'Mohavi Accounting Practice', key: 'accounting', variant: 'circle', blurb: ['Professional accounting', 'and financial services', 'for individuals and businesses.'] },
  { name: 'Mohavi Property', key: 'property', variant: 'circle', blurb: ['Property development', 'and investment', 'opportunities.'] },
  { name: 'Mohavi Mining', key: 'mining', variant: 'circle', blurb: ['Responsible mining', 'and mineral resources', 'development.'] },
  { name: 'Mohavi Medical', key: 'medical', variant: 'circle', blurb: ['Healthcare solutions', 'for healthier', 'communities.'] },
  { name: 'Fusionista Restaurant & Spa', key: 'fusionista', variant: 'fus', blurb: ['Fine dining and spa', 'experiences that inspire.'], href: '#' },
  { name: 'The Codfather @ Mohavi', key: 'codfather', variant: 'brand', blurb: ['A premium', 'lifestyle destination.'], href: '#' },
  { name: 'Mohavi Spa', key: 'spa', variant: 'brand', blurb: ['Relax, rejuvenate', 'and restore.'], href: '#' },
  { name: 'Mohavi Foundation', key: 'foundation', variant: 'circle', blurb: ['Creating a positive impact', 'through community', 'development.'] },
]

export const values = [
  { title: 'Strength & unity', text: ['One herd, one vision.', 'Stronger together', 'through Ubuntu.'], img: '/images/value-1.png', w: 51 },
  { title: 'Wisdom', text: ['Knowledge, experience', 'and long-term thinking', 'guide our decisions.'], img: '/images/value-2.png', w: 50 },
  { title: 'Community', text: ['We create jobs,', 'develop skills and', 'uplift communities.'], img: '/images/value-3.png', w: 56 },
  { title: 'Integrity', text: ['Honest, transparent,', 'trustworthy and fair.', 'We do what is right.'], img: '/images/value-4.png', w: 46 },
]
