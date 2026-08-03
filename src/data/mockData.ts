import { MarketplaceProduct, RFQItem, Testimonial, FAQItem } from '../types';

export const INITIAL_PRODUCTS: MarketplaceProduct[] = [
  {
    id: 'prod-1',
    title: '5kW Tier-1 Hybrid Solar Inverter System',
    category: 'Solar & Tech',
    supplierName: 'Harare Green Energy Solutions',
    supplierCity: 'Harare',
    country: 'Zimbabwe',
    priceUsd: 850,
    priceZig: 22100,
    minOrder: '1 Unit',
    stockStatus: 'In Stock',
    verified: true,
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    description: 'High efficiency hybrid inverter with dual MPPT, suitable for homes & commercial farms across Zimbabwe.',
    phoneWhatsApp: '+263771234567'
  },
  {
    id: 'prod-2',
    title: 'Grade-A White Maize Grain (50kg Bags)',
    category: 'Agriculture',
    supplierName: 'Mazowe Agri Producers Co-op',
    supplierCity: 'Mazowe',
    country: 'Zimbabwe',
    priceUsd: 14.50,
    priceZig: 377,
    minOrder: '20 Bags (1 Ton)',
    stockStatus: 'In Stock',
    verified: true,
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    description: 'Freshly harvested dry white maize grain. Tested moisture content < 12.5%. Bulk regional transport available.',
    phoneWhatsApp: '+263712987654'
  },
  {
    id: 'prod-3',
    title: 'Heavy Duty Deformed Steel Rebar (12mm x 12m)',
    category: 'Hardware & Construction',
    supplierName: 'Bulawayo Steel & Hardware Supplies',
    supplierCity: 'Bulawayo',
    country: 'Zimbabwe',
    priceUsd: 9.80,
    priceZig: 254.80,
    minOrder: '50 Bundles',
    stockStatus: 'In Stock',
    verified: true,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    description: 'Structural grade high-tensile steel rebars for building contractors in Bulawayo and Southern Africa.',
    phoneWhatsApp: '+263773112233'
  },
  {
    id: 'prod-4',
    title: 'Organic Extra Virgin Peanut Butter (1L Tub)',
    category: 'FMCG & Groceries',
    supplierName: 'Murewa Craft Food Processors',
    supplierCity: 'Murewa',
    country: 'Zimbabwe',
    priceUsd: 3.20,
    priceZig: 83.20,
    minOrder: '12 Tubs (1 Case)',
    stockStatus: 'In Stock',
    verified: true,
    image: 'https://images.unsplash.com/photo-1588615419954-5131023d1b78?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    description: '100% natural pure roasted groundnut butter. Zero additives or palm oil. Popular with retail supermarkets.',
    phoneWhatsApp: '+263774556677'
  },
  {
    id: 'prod-5',
    title: 'Hand-Carved Stone Sculptures & Shona Art',
    category: 'Textiles & Craft',
    supplierName: 'Tengenege Sculptors Collective',
    supplierCity: 'Guruve',
    country: 'Zimbabwe',
    priceUsd: 120,
    priceZig: 3120,
    minOrder: '3 Pieces',
    stockStatus: 'Made to Order',
    verified: true,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    description: 'Authentic serpentine stone carvings handcrafted by renown Zimbabwean artisans. Export certified.',
    phoneWhatsApp: '+263715889900'
  },
  {
    id: 'prod-6',
    title: 'Lithium LiFePO4 Battery Pack 48V 100Ah',
    category: 'Solar & Tech',
    supplierName: 'Southern Africa Power Tech',
    supplierCity: 'Johannesburg / Harare Warehouse',
    country: 'Regional SADC',
    priceUsd: 1150,
    priceZig: 29900,
    minOrder: '1 Pack',
    stockStatus: 'In Stock',
    verified: true,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
    rating: 4.95,
    description: '6000+ cycle lifespan wall-mounted solar battery with smart BMS system. Cross-border warranty guaranteed.',
    phoneWhatsApp: '+27821234567'
  }
];

export const INITIAL_RFQS: RFQItem[] = [
  {
    id: 'rfq-101',
    title: 'Urgent: Seeking 250 Tons Compound D Fertilizer',
    buyerName: 'Chinhoyi Commercial Farmers Union',
    location: 'Chinhoyi, Zimbabwe',
    quantity: '250 Metric Tons',
    targetBudgetUsd: 140000,
    targetBudgetZig: 3640000,
    urgency: 'Immediate (24h)',
    quotesReceived: 6,
    postedDate: '2 hours ago',
    status: 'Open for Quotes'
  },
  {
    id: 'rfq-102',
    title: 'Procurement of 15x Heavy Duty Solar Water Pumps',
    buyerName: 'Sabi Valley Irrigation Project',
    location: 'Chipinge, Zimbabwe',
    quantity: '15 Systems (3HP to 7.5HP)',
    targetBudgetUsd: 28000,
    targetBudgetZig: 728000,
    urgency: 'Within 1 Week',
    quotesReceived: 4,
    postedDate: '5 hours ago',
    status: 'Open for Quotes'
  },
  {
    id: 'rfq-103',
    title: '5,000 Branded Cotton Workwear Overalls',
    buyerName: 'Midlands Mining Operations',
    location: 'Kwekwe, Zimbabwe',
    quantity: '5,000 Units',
    targetBudgetUsd: 45000,
    targetBudgetZig: 1170000,
    urgency: 'Within 1 Week',
    quotesReceived: 8,
    postedDate: '1 day ago',
    status: 'Open for Quotes'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Tendai Mutasa',
    role: 'Managing Director',
    company: 'Harare Agri-Tools & Hardware',
    city: 'Harare',
    country: 'Zimbabwe 🇿🇼',
    content: 'Comfort Business Hub changed how we reach regional clients. Before, broker middleman fees ate 18% of our margins. With Comfort Business Hub, we publish our prices in USD and ZiG, get direct WhatsApp inquiries from Bulawayo and Mutare, and keep 100% of our revenue. It’s truly free and open!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    metrics: 'Saved $14,200+ in broker fees in 6 months'
  },
  {
    id: 'test-2',
    name: 'Chipo Sibanda',
    role: 'Head of Procurement',
    company: 'Zambezi Solar Energy Co.',
    city: 'Bulawayo',
    country: 'Zimbabwe 🇿🇼',
    content: 'Posting RFQs on Comfort Business Hub takes less than 2 minutes. Verified Zimbabwean suppliers respond within hours with zero markups. The open-source transparency gives us full confidence that our trade data remains private and unmanipulated.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    metrics: 'Procurement lead time reduced by 65%'
  },
  {
    id: 'test-3',
    name: 'Kudzai Moyo',
    role: 'Cross-Border Logistics & Trade',
    company: 'SADC Express Goods',
    city: 'Beitbridge / Musina',
    country: 'Regional Africa 🌍',
    content: 'As a regional trader moving goods between South Africa, Zimbabwe, and Zambia, Comfort Business Hub is the ultimate digital bridge. Direct messaging and clear multi-currency support (USD/ZiG/ZAR) make regional trade effortless.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    metrics: 'Connected with 45+ new regional buyers'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is Comfort Business Hub?',
    answer: 'Comfort Business Hub is a modern, 100% free and open-source two-sided e-commerce marketplace specifically designed for Zimbabweans and regional African businesses. It connects local and regional Suppliers & Sellers directly with Clients & Buyers without middleman brokers or hidden commission charges.'
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Is Comfort Business Hub really 100% free to use?',
    answer: 'Yes! Comfort Business Hub is completely free. There are no listing fees, no transaction commissions, no monthly subscription tier traps, and no paywalls. You can register as a seller, post unlimited products, or submit buyer RFQs free of charge.'
  },
  {
    id: 'faq-3',
    category: 'Suppliers',
    question: 'How do Suppliers and Sellers benefit?',
    answer: 'Suppliers get direct visibility to verified regional buyers across Zimbabwe (Harare, Bulawayo, Mutare, Gweru) and neighboring SADC countries. You can showcase dual currency pricing (USD and ZiG), receive instant buyer inquiries via WhatsApp or phone, and manage your inventory with 0% commission deductions.'
  },
  {
    id: 'faq-4',
    category: 'Buyers',
    question: 'How do Clients and Buyers use the platform?',
    answer: 'Buyers can either browse the direct supplier catalog or post a custom Request for Quotation (RFQ). When you post an RFQ (e.g., needing 500 bags of fertilizer or 10 solar inverters), verified regional suppliers bid directly with their lowest wholesale prices.'
  },
  {
    id: 'faq-5',
    category: 'Open Source & Tech',
    question: 'Why is it Open Source and how can developers participate?',
    answer: 'Comfort Business Hub is built on open principles to foster trade autonomy, economic transparency, and digital sovereignty in Zimbabwe and Africa. Developers and tech institutions can inspect the source code on GitHub, self-host custom instances for enterprise co-ops, or contribute features.'
  },
  {
    id: 'faq-6',
    category: 'General',
    question: 'Which currencies are supported?',
    answer: 'The platform natively supports multi-currency pricing, including United States Dollars (USD), ZiG (Zimbabwe Gold), South African Rand (ZAR), and regional African currencies with live real-time rate conversion helpers.'
  }
];

export const REGIONAL_NODES = [
  { name: 'Harare', country: 'Zimbabwe 🇿🇼', role: 'Main Commercial Hub', activeSellers: 340 },
  { name: 'Bulawayo', country: 'Zimbabwe 🇿🇼', role: 'Industrial & Tech Center', activeSellers: 215 },
  { name: 'Mutare', country: 'Zimbabwe 🇿🇼', role: 'Eastern Trade Corridor', activeSellers: 140 },
  { name: 'Gweru & Kwekwe', country: 'Zimbabwe 🇿🇼', role: 'Mining & Agriculture', activeSellers: 180 },
  { name: 'Mazowe & Chinhoyi', country: 'Zimbabwe 🇿🇼', role: 'Farming Co-ops', activeSellers: 290 },
  { name: 'Beitbridge / Musina', country: 'Zim-SA Border 🇿🇼🇿🇦', role: 'Cross-Border Logistics', activeSellers: 410 },
  { name: 'Lusaka & Livingstone', country: 'Zambia 🇿🇲', role: 'Northern Trade Corridor', activeSellers: 195 },
  { name: 'Gaborone & Francistown', country: 'Botswana 🇧🇼', role: 'Western SADC Corridor', activeSellers: 130 }
];
