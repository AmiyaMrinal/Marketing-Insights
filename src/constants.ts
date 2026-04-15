import { Product, Competitor } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'rajnigandha',
    name: 'Rajnigandha',
    category: 'Premium Pan Masala',
    description: 'The world\'s largest selling premium pan masala, Rajnigandha is a blend of handpicked betel nuts, lime, catechu and rare spices.',
    positioning: 'Premium / Luxury',
    constituents: [
      { name: 'Areca Nut', role: 'Main ingredient, stimulant', effects: 'Mild euphoria, alertness', healthImplications: 'Carcinogenic, addictive' },
      { name: 'Catechu', role: 'Astringent, colorant', effects: 'Mouth cooling', healthImplications: 'Digestive aid in small amounts' },
      { name: 'Lime', role: 'Activator for alkaloids', effects: 'Releases nicotine/alkaloids', healthImplications: 'Can cause mouth ulcers' },
      { name: 'Saffron', role: 'Flavoring, premium touch', effects: 'Aroma', healthImplications: 'Antioxidant' }
    ],
    variants: ['Sachet', 'Pouch', 'Tin (100g, 50g)'],
    competitors: [
      { name: 'Vimal', brand: 'Vimal' },
      { name: 'Pan Bahar', brand: 'Pan Bahar' },
      { name: 'Pan Parag', brand: 'Pan Parag' }
    ],
    pricing: {
      range: '₹5 to ₹500',
      retailerMargins: 'High (15-20%)',
      economics: 'Premium tins drive high value, sachets drive volume.'
    },
    marketing: {
      surrogateStrategy: 'Rajnigandha Silver Pearls (Elaichi)',
      campaignExamples: ['"Kuch Kar Dikhao"', '"Success is the only signature"'],
      retailPush: 'Exclusive branding at premium outlets, high visibility.'
    },
    distribution: {
      channel: 'C&F -> Super Stockist -> Distributor -> Retailer',
      model: 'Sachet-driven volume with premium tin availability.',
      retailerDominance: 'High pull due to brand loyalty.'
    },
    insights: [
      'Often used as a status symbol in rural and semi-urban areas.',
      'Strongest brand recall in the premium segment.'
    ],
    imageUrl: 'https://storage.googleapis.com/static.miraiproject.io/applet-assets/rajnigandha_premium_pan_masala.png'
  },
  {
    id: 'khajoor',
    name: 'Tulsi Royal Khajoor (TRK)',
    category: 'Premium Mouth Freshener',
    description: 'Tulsi Royal Khajoor (TRK) is a premium mouth freshener made from high-quality dates, infused with exotic flavors and silver leaves.',
    positioning: 'Premium / Lifestyle',
    constituents: [
      { name: 'Dates', role: 'Main ingredient', effects: 'Natural sweetness, energy', healthImplications: 'Rich in fiber and antioxidants' },
      { name: 'Silver Leaves', role: 'Premium touch', effects: 'Visual appeal', healthImplications: 'None significant' },
      { name: 'Exotic Flavors', role: 'Aroma', effects: 'Freshness', healthImplications: 'None' }
    ],
    variants: ['Premium Tin', 'Sachet'],
    competitors: [
      { name: 'Baba Khajoor', brand: 'Baba' },
      { name: 'Local Premium Brands', brand: 'Various' }
    ],
    pricing: {
      range: '₹10 to ₹250',
      retailerMargins: 'High',
      economics: 'Targeted at urban and semi-urban premium consumers looking for non-tobacco alternatives.'
    },
    marketing: {
      surrogateStrategy: 'Direct branding',
      campaignExamples: ['Focus on "Royal Taste" and "Natural Freshness"'],
      retailPush: 'High visibility at premium retail points.'
    },
    distribution: {
      channel: 'Distributor -> Retailer',
      model: 'Premium packaging focused.',
      retailerDominance: 'Growing demand in the premium mouth freshener segment.'
    },
    insights: [
      'Highly popular as a healthier alternative to traditional pan masala.',
      'Strong seasonal demand during festivals and weddings.'
    ],
    imageUrl: 'https://storage.googleapis.com/static.miraiproject.io/applet-assets/mastaba_premium_pan_masala.png'
  }
];

export const COMPETITORS: Competitor[] = [
  {
    id: 'vimal',
    name: 'Vimal',
    portfolio: ['Vimal Pan Masala', 'Vimal Elaichi', 'Vimal Pouch'],
    pricingStrategy: 'Aggressive pricing, matching Rajnigandha in premium and undercutting in mass.',
    distributionStrength: 'Extremely strong in West and North India.',
    marketingCampaigns: ['"Bolo Zubaan Kesari" (Surrogate)'],
    retailMarginComparison: 'Often offers higher margins to retailers than DS Group to gain shelf space.',
    swot: {
      strengths: ['Massive marketing budget', 'Strong celebrity endorsements', 'Deep distribution'],
      weaknesses: ['Perceived as slightly lower quality than Rajnigandha', 'Regulatory issues'],
      opportunities: ['Expansion into South India', 'Growing demand for non-tobacco variants'],
      threats: ['Increasing health awareness', 'Strict government regulations on pan masala']
    },
    imageUrl: 'https://picsum.photos/seed/vimal-pan-masala-branding/800/600'
  },
  {
    id: 'pan-bahar',
    name: 'Pan Bahar',
    portfolio: ['Pan Bahar Premium', 'Pan Bahar Crystal', 'Pan Bahar Black'],
    pricingStrategy: 'Premium positioning, often the direct rival to Rajnigandha.',
    distributionStrength: 'Strong legacy presence in North and Central India.',
    marketingCampaigns: ['"The Heritage of Taste"'],
    retailMarginComparison: 'Competitive with DS Group.',
    swot: {
      strengths: ['Legacy brand value', 'Premium perception'],
      weaknesses: ['Slower innovation compared to DS Group', 'Limited youth appeal'],
      opportunities: ['Modern trade expansion', 'New product categories like mouthwash'],
      threats: ['Aggressive competition from Vimal', 'Changing consumer preferences']
    },
    imageUrl: 'https://picsum.photos/seed/pan-bahar-heritage-pan-masala/800/600'
  }
];
