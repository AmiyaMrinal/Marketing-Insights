export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  positioning: string;
  constituents: {
    name: string;
    role: string;
    effects: string;
    healthImplications: string;
  }[];
  variants: string[];
  competitors: {
    name: string;
    brand: string;
  }[];
  pricing: {
    range: string;
    retailerMargins: string;
    economics: string;
  };
  marketing: {
    surrogateStrategy: string;
    campaignExamples: string[];
    retailPush: string;
  };
  distribution: {
    channel: string;
    model: string;
    retailerDominance: string;
  };
  insights: string[];
  imageUrl: string;
}

export interface Competitor {
  id: string;
  name: string;
  portfolio: string[];
  pricingStrategy: string;
  distributionStrength: string;
  marketingCampaigns: string[];
  retailMarginComparison: string;
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  imageUrl: string;
}

export interface Attachment {
  url: string;
  name: string;
  type: 'image' | 'pdf' | 'ppt' | 'pptx' | 'other';
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  imageUrl: string;
  caption: string;
  tags: string[];
  location: string;
  timestamp: any;
  likes: string[]; // Array of user IDs
  outletType: string;
  brands: string[];
  attachments?: Attachment[];
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: any;
}

export interface NewsItem {
  title: string;
  link: string;
  snippet: string;
  source: string;
  date: string;
  category: string;
}
