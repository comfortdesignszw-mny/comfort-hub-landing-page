export type UserRole = 'supplier' | 'buyer';

export type Currency = 'USD' | 'ZiG' | 'ZAR';

export interface MarketplaceProduct {
  id: string;
  title: string;
  category: 'Agriculture' | 'Solar & Tech' | 'Hardware & Construction' | 'FMCG & Groceries' | 'Textiles & Craft' | 'Industrial';
  supplierName: string;
  supplierCity: string;
  country: string;
  priceUsd: number;
  priceZig: number;
  minOrder: string;
  stockStatus: 'In Stock' | 'Made to Order' | 'Limited Stock';
  verified: boolean;
  image: string;
  rating: number;
  description: string;
  phoneWhatsApp: string;
}

export interface RFQItem {
  id: string;
  title: string;
  buyerName: string;
  location: string;
  quantity: string;
  targetBudgetUsd: number;
  targetBudgetZig: number;
  urgency: 'Immediate (24h)' | 'Within 1 Week' | 'Flexible';
  quotesReceived: number;
  postedDate: string;
  status: 'Open for Quotes' | 'Fulfilled';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  country: string;
  content: string;
  avatar: string;
  metrics: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Suppliers' | 'Buyers' | 'Open Source & Tech';
}
