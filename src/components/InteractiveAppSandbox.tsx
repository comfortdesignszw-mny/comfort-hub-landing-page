import React, { useState } from 'react';
import { Search, Plus, Phone, MessageSquare, ShieldCheck, Filter, ArrowUpRight, Check, X, Store, ShoppingCart, RefreshCw, Layers, Zap } from 'lucide-react';
import { MarketplaceProduct, RFQItem, Currency } from '../types';
import { INITIAL_PRODUCTS, INITIAL_RFQS } from '../data/mockData';

interface InteractiveAppSandboxProps {
  selectedCurrency: Currency;
  onCurrencyChange: (c: Currency) => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

export const InteractiveAppSandbox: React.FC<InteractiveAppSandboxProps> = ({
  selectedCurrency,
  onCurrencyChange,
  isModal = false,
  onCloseModal
}) => {
  const [products, setProducts] = useState<MarketplaceProduct[]>(INITIAL_PRODUCTS);
  const [rfqs, setRfqs] = useState<RFQItem[]>(INITIAL_RFQS);
  const [activeTab, setActiveTab] = useState<'catalog' | 'rfq' | 'add-product' | 'post-rfq'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Contact Drawer state
  const [contactingProduct, setContactingProduct] = useState<MarketplaceProduct | null>(null);
  const [contactSuccess, setContactSuccess] = useState(false);

  // New Product form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MarketplaceProduct['category']>('Agriculture');
  const [newSupplier, setNewSupplier] = useState('');
  const [newCity, setNewCity] = useState('Harare');
  const [newPriceUsd, setNewPriceUsd] = useState<number>(25);
  const [newMinOrder, setNewMinOrder] = useState('1 Box');
  const [newPhone, setNewPhone] = useState('+263771000000');
  const [newDesc, setNewDesc] = useState('');
  const [productAddedSuccess, setProductAddedSuccess] = useState(false);

  // New RFQ form state
  const [rfqTitle, setRfqTitle] = useState('');
  const [rfqBuyer, setRfqBuyer] = useState('');
  const [rfqLocation, setRfqLocation] = useState('Bulawayo, Zimbabwe');
  const [rfqQuantity, setRfqQuantity] = useState('100 Units');
  const [rfqBudgetUsd, setRfqBudgetUsd] = useState<number>(1500);
  const [rfqAddedSuccess, setRfqAddedSuccess] = useState(false);

  // Currency conversion rates
  const zigRate = 26; // 1 USD = 26 ZiG approx
  const zarRate = 18.5; // 1 USD = 18.5 ZAR approx

  const formatPrice = (usdAmount: number) => {
    if (selectedCurrency === 'ZiG') {
      return `ZiG ${(usdAmount * zigRate).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    }
    if (selectedCurrency === 'ZAR') {
      return `R ${(usdAmount * zarRate).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    }
    return `$${usdAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const categories = ['All', 'Solar & Tech', 'Agriculture', 'Hardware & Construction', 'FMCG & Groceries', 'Textiles & Craft'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.supplierCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSupplier) return;

    const created: MarketplaceProduct = {
      id: `prod-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      supplierName: newSupplier,
      supplierCity: newCity,
      country: 'Zimbabwe',
      priceUsd: newPriceUsd,
      priceZig: newPriceUsd * zigRate,
      minOrder: newMinOrder,
      stockStatus: 'In Stock',
      verified: true,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      rating: 5.0,
      description: newDesc || 'Quality product listed on Comfort Business Hub for free direct inquiry.',
      phoneWhatsApp: newPhone
    };

    setProducts([created, ...products]);
    setProductAddedSuccess(true);
    setTimeout(() => {
      setProductAddedSuccess(false);
      setActiveTab('catalog');
      setNewTitle('');
      setNewSupplier('');
      setNewDesc('');
    }, 1500);
  };

  const handlePostRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqTitle || !rfqBuyer) return;

    const created: RFQItem = {
      id: `rfq-${Date.now()}`,
      title: rfqTitle,
      buyerName: rfqBuyer,
      location: rfqLocation,
      quantity: rfqQuantity,
      targetBudgetUsd: rfqBudgetUsd,
      targetBudgetZig: rfqBudgetUsd * zigRate,
      urgency: 'Within 1 Week',
      quotesReceived: 0,
      postedDate: 'Just now',
      status: 'Open for Quotes'
    };

    setRfqs([created, ...rfqs]);
    setRfqAddedSuccess(true);
    setTimeout(() => {
      setRfqAddedSuccess(false);
      setActiveTab('rfq');
      setRfqTitle('');
      setRfqBuyer('');
    }, 1500);
  };

  const content = (
    <div className="bg-slate-900 text-white rounded-3xl border border-cyan-500/30 overflow-hidden shadow-2xl">
      
      {/* Sandbox Header / Top Bar */}
      <div className="bg-slate-950 p-4 sm:p-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center">
            <Store className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white">Comfort Business Hub</span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-bold px-2 py-0.5 rounded border border-cyan-500/40 font-mono">
                LIVE DEMO SANDBOX
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Test listing products & posting RFQs in real-time with zero broker fees.
            </p>
          </div>
        </div>

        {/* Top Controls: Currency & Close */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 px-2 py-1 rounded-xl text-xs font-mono">
            <span className="text-slate-400 mr-1">Currency:</span>
            <button
              onClick={() => onCurrencyChange('USD')}
              className={`px-2 py-0.5 rounded-lg font-bold ${selectedCurrency === 'USD' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              USD ($)
            </button>
            <button
              onClick={() => onCurrencyChange('ZiG')}
              className={`px-2 py-0.5 rounded-lg font-bold ${selectedCurrency === 'ZiG' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              ZiG
            </button>
            <button
              onClick={() => onCurrencyChange('ZAR')}
              className={`px-2 py-0.5 rounded-lg font-bold ${selectedCurrency === 'ZAR' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              ZAR
            </button>
          </div>

          {isModal && onCloseModal && (
            <button
              onClick={onCloseModal}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Sub-Tabs inside Sandbox */}
      <div className="bg-slate-950/60 px-4 sm:px-6 border-b border-slate-800/80 flex items-center justify-between overflow-x-auto gap-2 py-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'catalog'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Supplier Product Catalog ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('rfq')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'rfq'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Buyer RFQ Notices ({rfqs.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('add-product')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500/30 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>List Product for Free</span>
          </button>

          <button
            onClick={() => setActiveTab('post-rfq')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post Free RFQ</span>
          </button>
        </div>
      </div>

      {/* MAIN TAB CONTENT */}
      <div className="p-4 sm:p-6 min-h-[480px]">
        
        {/* TAB 1: CATALOG */}
        {activeTab === 'catalog' && (
          <div>
            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search products, suppliers, or cities (e.g. Harare, Solar, Maize)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Category pills */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                      selectedCategory === cat
                        ? 'bg-slate-800 text-cyan-300 border border-cyan-500/40'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-slate-900">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 bg-slate-900/90 text-cyan-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-cyan-500/30 flex items-center gap-1 font-mono">
                        <ShieldCheck className="w-3 h-3 text-cyan-400" />
                        <span>VERIFIED SUPPLIER</span>
                      </div>

                      <div className="absolute top-2 right-2 bg-slate-950/80 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                        {p.category}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="text-xs text-cyan-400 font-semibold mb-1 flex items-center justify-between">
                        <span>📍 {p.supplierCity}, {p.country}</span>
                        <span className="text-slate-400 text-[11px]">MOQ: {p.minOrder}</span>
                      </div>

                      <h4 className="font-bold text-base text-white line-clamp-2 mb-2">{p.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-3">{p.description}</p>
                      
                      <div className="text-xs text-slate-300 border-t border-slate-800/80 pt-2 flex items-center justify-between">
                        <span className="text-slate-400">{p.supplierName}</span>
                        <span className="text-amber-400 font-bold">★ {p.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Direct Price</div>
                      <div className="text-lg font-black text-cyan-300 font-mono">
                        {formatPrice(p.priceUsd)}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setContactingProduct(p);
                        setContactSuccess(false);
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Contact Supplier</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: RFQ BOARD */}
        {activeTab === 'rfq' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-amber-400" /> Live Request for Quotation (RFQ) Feed
                </h3>
                <p className="text-xs text-slate-400">
                  Regional commercial buyers looking for wholesale suppliers. Zero broker commissions.
                </p>
              </div>

              <button
                onClick={() => setActiveTab('post-rfq')}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Post Your RFQ
              </button>
            </div>

            <div className="space-y-4">
              {rfqs.map((rfq) => (
                <div
                  key={rfq.id}
                  className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 hover:border-amber-400 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/30 font-mono">
                        {rfq.urgency}
                      </span>
                      <span className="text-xs text-slate-400">Posted {rfq.postedDate}</span>
                    </div>

                    <h4 className="text-lg font-extrabold text-white">{rfq.title}</h4>
                    <p className="text-xs text-slate-300">
                      <strong>Buyer:</strong> {rfq.buyerName} ({rfq.location}) • <strong>Quantity Required:</strong> {rfq.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-slate-800 pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <div className="text-[10px] text-slate-400 uppercase font-mono">Target Budget</div>
                      <div className="text-base font-extrabold text-amber-400 font-mono">
                        {formatPrice(rfq.targetBudgetUsd)}
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`Bid submitted to ${rfq.buyerName}! Supplier quote sent directly via Comfort Business Hub with 0% commission.`)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-amber-500/40 transition cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Submit Direct Quote ({rfq.quotesReceived} bids)</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADD PRODUCT LISTING (FREE) */}
        {activeTab === 'add-product' && (
          <div className="max-w-2xl mx-auto bg-slate-950 p-6 sm:p-8 rounded-3xl border border-cyan-500/40">
            <h3 className="text-xl font-black text-white mb-2 flex items-center gap-2">
              <Store className="w-5 h-5 text-cyan-400" /> List Your Product for Free
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Publish your products to regional buyers across Zimbabwe (Harare, Bulawayo, Mutare) and SADC. Zero listing fees!
            </p>

            {productAddedSuccess ? (
              <div className="p-6 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 text-center text-cyan-300">
                <Check className="w-10 h-10 mx-auto text-cyan-400 mb-2" />
                <h4 className="font-bold text-lg">Product Listed Successfully!</h4>
                <p className="text-xs mt-1">Your item is now live on Comfort Business Hub catalog with 0% commission.</p>
              </div>
            ) : (
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Product Title</label>
                  <input
                    type="text"
                    placeholder="e.g. 10kW Lithium Battery or Grade-A Timber"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Agriculture">Agriculture</option>
                      <option value="Solar & Tech">Solar & Tech</option>
                      <option value="Hardware & Construction">Hardware & Construction</option>
                      <option value="FMCG & Groceries">FMCG & Groceries</option>
                      <option value="Textiles & Craft">Textiles & Craft</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">City / Region</label>
                    <input
                      type="text"
                      placeholder="e.g. Harare, Bulawayo, Mutare"
                      required
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Supplier / Business Name</label>
                    <input
                      type="text"
                      placeholder="e.g. ZimTech Distributors"
                      required
                      value={newSupplier}
                      onChange={(e) => setNewSupplier(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Wholesale Price (USD)</label>
                    <input
                      type="number"
                      step="0.5"
                      required
                      value={newPriceUsd}
                      onChange={(e) => setNewPriceUsd(Number(e.target.value))}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">WhatsApp / Phone Contact</label>
                  <input
                    type="text"
                    placeholder="+26377..."
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Brief description of product features, stock readiness, and transport notes..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer"
                >
                  Publish Free Listing
                </button>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: POST RFQ */}
        {activeTab === 'post-rfq' && (
          <div className="max-w-2xl mx-auto bg-slate-950 p-6 sm:p-8 rounded-3xl border border-amber-500/40">
            <h3 className="text-xl font-black text-white mb-2 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-amber-400" /> Post a Free Request for Quotation (RFQ)
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Let verified suppliers bid directly on your bulk needs. 0% middleman markups!
            </p>

            {rfqAddedSuccess ? (
              <div className="p-6 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-center text-amber-300">
                <Check className="w-10 h-10 mx-auto text-amber-400 mb-2" />
                <h4 className="font-bold text-lg">RFQ Posted Successfully!</h4>
                <p className="text-xs mt-1">Verified regional suppliers will now submit competitive price quotes.</p>
              </div>
            ) : (
              <form onSubmit={handlePostRfq} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">What do you need?</label>
                  <input
                    type="text"
                    placeholder="e.g. 500 Bags Compound D Fertilizer or 20x Solar Inverters"
                    required
                    value={rfqTitle}
                    onChange={(e) => setRfqTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Buyer / Company Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Bulawayo Hardware Stores"
                      required
                      value={rfqBuyer}
                      onChange={(e) => setRfqBuyer(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Quantity Required</label>
                    <input
                      type="text"
                      placeholder="e.g. 500 Units / 10 Tons"
                      required
                      value={rfqQuantity}
                      onChange={(e) => setRfqQuantity(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Bulawayo, Zimbabwe"
                      required
                      value={rfqLocation}
                      onChange={(e) => setRfqLocation(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Target Budget (USD)</label>
                    <input
                      type="number"
                      placeholder="Target budget amount"
                      required
                      value={rfqBudgetUsd}
                      onChange={(e) => setRfqBudgetUsd(Number(e.target.value))}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition cursor-pointer"
                >
                  Post Free RFQ to Suppliers
                </button>
              </form>
            )}
          </div>
        )}

      </div>

      {/* MODAL: CONTACT SUPPLIER DRAWER */}
      {contactingProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/40 rounded-3xl max-w-md w-full p-6 text-white shadow-2xl relative">
            <button
              onClick={() => setContactingProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-base">{contactingProduct.supplierName}</h4>
                <p className="text-xs text-cyan-400">📍 {contactingProduct.supplierCity}, {contactingProduct.country}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs mb-4 space-y-1">
              <div className="font-bold text-white">{contactingProduct.title}</div>
              <div className="text-slate-400">Price: <span className="text-cyan-300 font-bold">{formatPrice(contactingProduct.priceUsd)}</span> (MOQ: {contactingProduct.minOrder})</div>
            </div>

            {contactSuccess ? (
              <div className="p-4 rounded-xl bg-cyan-500/20 border border-cyan-500/50 text-center text-cyan-300 text-xs font-bold">
                ✓ Direct WhatsApp session initiated with {contactingProduct.supplierName}! Zero commission applied.
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Comfort Business Hub connects you directly with the supplier. Choose how you wish to communicate:
                </p>

                <button
                  onClick={() => {
                    setContactSuccess(true);
                    setTimeout(() => setContactingProduct(null), 2000);
                  }}
                  className="w-full py-3 rounded-xl font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition flex items-center justify-center gap-2 text-xs"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Chat ({contactingProduct.phoneWhatsApp})</span>
                </button>

                <button
                  onClick={() => {
                    setContactSuccess(true);
                    setTimeout(() => setContactingProduct(null), 2000);
                  }}
                  className="w-full py-3 rounded-xl font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition flex items-center justify-center gap-2 text-xs"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Supplier Directly</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <div className="w-full max-w-6xl my-auto">
          {content}
        </div>
      </div>
    );
  }

  return (
    <section id="interactive-demo" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" /> Live Software Preview
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Experience Comfort Business Hub Live
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base">
            Test the two-sided marketplace right now. Browse real-time products, test posting an RFQ, or publish a listing for free.
          </p>
        </div>

        {content}
      </div>
    </section>
  );
};

