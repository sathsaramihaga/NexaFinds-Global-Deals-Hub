/**
 * NexaFinds Global — Product Catalog, Categories & Ad Monetization Data
 * Pure static JS data layer (Zero Node.js required).
 * Tip: You can manage products & ads visually in manage.html and export an updated version of this file!
 */

window.NEXA_DEFAULT_CATEGORIES = [
  {
    id: 'electronics',
    name: 'Electronics & Audio',
    icon: 'fa-headphones',
    countLabel: 'Headphones, Cameras & Drones',
    color: 'from-slate-900 to-slate-700',
    image: 'assets/images/prod-headphones.jpg'
  },
  {
    id: 'wearables',
    name: 'Smartwatches & Tech',
    icon: 'fa-clock',
    countLabel: 'Wearables, Trackers & Bands',
    color: 'from-amber-600 to-orange-500',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/hero-banner.jpg'
  },
  {
    id: 'gaming',
    name: 'Gaming & Desk Setup',
    icon: 'fa-gamepad',
    countLabel: 'Keyboards, Mice & Monitors',
    color: 'from-indigo-700 to-blue-600',
    image: 'assets/images/prod-keyboard.jpg'
  },
  {
    id: 'home',
    name: 'Smart Home & Kitchen',
    icon: 'fa-mug-hot',
    countLabel: 'Espresso, Projectors & Appliances',
    color: 'from-emerald-700 to-teal-600',
    image: 'assets/images/prod-espresso.jpg'
  },
  {
    id: 'fashion',
    name: 'Footwear & Lifestyle',
    icon: 'fa-shoe-prints',
    countLabel: 'Sneakers, Apparel & Accessories',
    color: 'from-rose-600 to-pink-600',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/prod-backpack.jpg'
  },
  {
    id: 'travel',
    name: 'Travel & Outdoor Gear',
    icon: 'fa-suitcase-rolling',
    countLabel: 'Backpacks, Powerbanks & Drones',
    color: 'from-cyan-700 to-sky-600',
    image: 'assets/images/prod-backpack.jpg'
  }
];

window.NEXA_CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  LKR: { symbol: 'Rs ', rate: 295.0, label: 'LKR (Rs)' },
  AUD: { symbol: 'A$', rate: 1.53, label: 'AUD (A$)' }
};

window.NEXA_DEFAULT_PRODUCTS = [
  {
    id: 'nx-101',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Studio Headphones',
    category: 'electronics',
    store: 'Amazon',
    priceUSD: 298.00,
    originalPriceUSD: 399.99,
    rating: 4.9,
    reviewsCount: 14820,
    badge: 'Best Seller',
    couponCode: 'AUDIO25',
    image: 'assets/images/prod-headphones.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=wireless+noise+canceling+headphones&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 298.00, url: 'https://www.amazon.com/s?k=wireless+noise+canceling+headphones&tag=yourtag-20', note: 'Free Global Prime Shipping' },
      { store: 'Best Buy', priceUSD: 319.99, url: 'https://www.bestbuy.com', note: 'Official Warranty Included' },
      { store: 'eBay', priceUSD: 289.00, url: 'https://www.ebay.com', note: 'Top Rated Refurbished Option' }
    ],
    shortDesc: 'Industry-leading dual-processor active noise cancellation with 30-hour battery life and crystal-clear call quality.',
    description: 'Experience studio-grade acoustic precision wherever you travel. Equipped with 8 microphones, auto NC optimizer, multipoint Bluetooth 5.2 pairing, and ultra-plush synthetic leather earpads designed for all-day international flights or deep focus work.',
    features: [
      '30-hour battery life + 3-min quick charge for 3 hours playback',
      '8-microphone crystal clear hands-free calling',
      'Multipoint Bluetooth connection across 2 devices simultaneously',
      'Lightweight 250g ergonomic carbon-composite frame'
    ],
    clicks: 1248,
    featured: true,
    flashDeal: true
  },
  {
    id: 'nx-102',
    title: 'Apex Titanium Ultra AMOLED GPS Smartwatch (47mm Sapphire)',
    category: 'wearables',
    store: 'Amazon',
    priceUSD: 249.00,
    originalPriceUSD: 349.00,
    rating: 4.8,
    reviewsCount: 6430,
    badge: 'Top Rated',
    couponCode: 'FITPRO15',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/hero-banner.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=titanium+amoled+smartwatch&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 249.00, url: 'https://www.amazon.com/s?k=titanium+amoled+smartwatch&tag=yourtag-20', note: 'Ships Worldwide' },
      { store: 'AliExpress', priceUSD: 235.00, url: 'https://www.aliexpress.com', note: 'Global Official Store' }
    ],
    shortDesc: 'Aerospace titanium bezel, dual-band GPS, 14-day battery, and 100+ workout tracking modes with 5ATM waterproofing.',
    description: 'Built for athletes, travelers, and everyday productivity. Features a 2000-nit sapphire AMOLED screen readable in direct sunlight, continuous heart-rate & SpO2 monitoring, offline route maps, and wireless fast charging.',
    features: [
      'Grade-5 Titanium chassis & Sapphire crystal display',
      'Up to 14 days typical battery life on a single charge',
      'Dual-frequency L1+L5 precision satellite GPS',
      'iOS & Android seamless notifications + Bluetooth calls'
    ],
    clicks: 982,
    featured: true,
    flashDeal: true
  },
  {
    id: 'nx-103',
    title: 'Keychron Q1 Pro 75% CNC Aluminum Wireless Mechanical Keyboard',
    category: 'gaming',
    store: 'Amazon',
    priceUSD: 169.00,
    originalPriceUSD: 219.00,
    rating: 4.9,
    reviewsCount: 4190,
    badge: "Editor's Pick",
    couponCode: 'TYPE10',
    image: 'assets/images/prod-keyboard.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=75+aluminum+mechanical+keyboard&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 169.00, url: 'https://www.amazon.com/s?k=75+aluminum+mechanical+keyboard&tag=yourtag-20', note: 'In Stock - Fast Dispatch' },
      { store: 'AliExpress', priceUSD: 158.00, url: 'https://www.aliexpress.com', note: 'Direct Factory Bundle' }
    ],
    shortDesc: 'Hot-swappable gasket-mounted CNC aluminum chassis with QMK/VIA programmability and tri-mode wireless connectivity.',
    description: 'Upgrade your desk setup with a heavy-duty full-metal mechanical keyboard engineered for coders, creators, and competitive gamers. Double-gasket acoustics deliver a deep creamy thock out of the box.',
    features: [
      '6063 CNC machined full aluminum body with rotary knob',
      'Tri-mode: Bluetooth 5.1, 2.4GHz 1000Hz & USB-C wired',
      'Hot-swappable PCB compatible with 3-pin & 5-pin switches',
      'Mac & Windows dual keycap layout included'
    ],
    clicks: 874,
    featured: true,
    flashDeal: false
  },
  {
    id: 'nx-104',
    title: 'Lumix Creator 4K Mirrorless Vlogging Camera Kit (24-70mm Lens)',
    category: 'electronics',
    store: 'Amazon',
    priceUSD: 699.00,
    originalPriceUSD: 899.00,
    rating: 4.8,
    reviewsCount: 3120,
    badge: 'Flash Deal',
    couponCode: 'CREATOR50',
    image: 'assets/images/prod-camera.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=4k+mirrorless+vlogging+camera&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 699.00, url: 'https://www.amazon.com/s?k=4k+mirrorless+vlogging+camera&tag=yourtag-20', note: 'Includes 64GB SD + Tripod' },
      { store: 'eBay', priceUSD: 675.00, url: 'https://www.ebay.com', note: 'Authorized Global Dealer' }
    ],
    shortDesc: 'Ultra-sharp 4K 60fps 10-bit video, AI eye-tracking autofocus, flip-out touchscreen, and 5-axis in-body stabilization.',
    description: 'Designed for YouTubers, travelers, and photographers demanding cinema-grade dynamic range in a pocketable magnesium-alloy body. Supports USB-C webcam streaming and vertical 9:16 social recording.',
    features: [
      '24.2MP APS-C sensor with 4K 60fps oversampled video',
      'Real-time AI human/animal eye-tracking autofocus',
      '5-axis in-body image stabilization (up to 6.5 stops)',
      'Directional 3-capsule built-in studio microphone'
    ],
    clicks: 765,
    featured: true,
    flashDeal: true
  },
  {
    id: 'nx-105',
    title: 'Breville Barista Compact Stainless Steel Espresso Maker (15-Bar)',
    category: 'home',
    store: 'Amazon',
    priceUSD: 349.00,
    originalPriceUSD: 499.00,
    rating: 4.9,
    reviewsCount: 9540,
    badge: 'Best Seller',
    couponCode: 'CAFE30',
    image: 'assets/images/prod-espresso.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=stainless+steel+espresso+machine&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 349.00, url: 'https://www.amazon.com/s?k=stainless+steel+espresso+machine&tag=yourtag-20', note: 'Prime Global Eligible' },
      { store: 'Walmart', priceUSD: 365.00, url: 'https://www.walmart.com', note: '2-Year Protection Available' }
    ],
    shortDesc: '3-second ThermoJet heat-up, commercial 15-bar Italian pump, and micro-foam steam wand for cafe-quality lattes at home.',
    description: 'Bring specialty coffeehouse flavor to your kitchen countertop without taking up half your counter. Digital PID temperature control locks water at the exact 93°C sweet spot for rich golden crema.',
    features: [
      '3-second ThermoJet fast heating system',
      'PID digital temperature control & pre-infusion pressure',
      '360° stainless steel commercial steam wand for latte art',
      '1.8L removable water tank with integrated charcoal filter'
    ],
    clicks: 1120,
    featured: true,
    flashDeal: false
  },
  {
    id: 'nx-106',
    title: 'AeroStride Carbon-Plate Marathon Running Sneakers (Unisex)',
    category: 'fashion',
    store: 'Amazon',
    priceUSD: 118.00,
    originalPriceUSD: 165.00,
    rating: 4.7,
    reviewsCount: 5210,
    badge: 'Trending',
    couponCode: 'RUN20',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/prod-backpack.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=running+sneakers+mens+womens&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 118.00, url: 'https://www.amazon.com/s?k=running+sneakers+mens+womens&tag=yourtag-20', note: 'All Sizes Worldwide' },
      { store: 'eBay', priceUSD: 112.00, url: 'https://www.ebay.com', note: 'Authenticity Guaranteed' }
    ],
    shortDesc: 'Featherweight breathable knit upper with nitrogen-infused energy return foam and high-traction wet-grip outsole.',
    description: 'Engineered for daily 10K runs, gym sessions, and all-day urban walking. Responsive rocker geometry propels every stride while reducing knee and ankle fatigue.',
    features: [
      'Ultra-breathable 3D engineered mono-mesh upper',
      'Dual-density nitrogen midsole for 84% energy return',
      'Embedded forefoot carbon-nylon stability plate',
      'Only 215g per shoe (US Men 9)'
    ],
    clicks: 642,
    featured: true,
    flashDeal: true
  },
  {
    id: 'nx-107',
    title: 'NomadShield 35L Waterproof Anti-Theft Tech Travel Backpack',
    category: 'travel',
    store: 'AliExpress',
    priceUSD: 74.99,
    originalPriceUSD: 129.00,
    rating: 4.8,
    reviewsCount: 7810,
    badge: 'Value Pick',
    couponCode: 'NOMAD15',
    image: 'assets/images/prod-backpack.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=waterproof+travel+laptop+backpack&tag=yourtag-20',
    extraOffers: [
      { store: 'AliExpress', priceUSD: 74.99, url: 'https://www.aliexpress.com', note: 'Free International Shipping' },
      { store: 'Amazon', priceUSD: 84.99, url: 'https://www.amazon.com/s?k=waterproof+travel+laptop+backpack&tag=yourtag-20', note: 'Next-Day Prime Option' }
    ],
    shortDesc: 'Carry-on approved 17" laptop backpack with TSA-lock compartment, external USB-C fast-charge port, and ballistic nylon.',
    description: 'Built for digital nomads and international flyers. Features a 180-degree clamshell suitcase opening, hidden passport RFID pocket, luggage strap, and weather-sealed YKK zippers.',
    features: [
      'Fits up to 17.3" MacBook Pro + tablet in suspended sleeve',
      '1680D waterproof ballistic nylon & sealed zippers',
      'Built-in USB-A & USB-C pass-through charging port',
      'Hidden anti-theft RFID passport pocket on back panel'
    ],
    clicks: 895,
    featured: true,
    flashDeal: false
  },
  {
    id: 'nx-108',
    title: 'SkyHawk Mini 4K Pro Foldable GPS Camera Drone (Under 249g)',
    category: 'electronics',
    store: 'Amazon',
    priceUSD: 379.00,
    originalPriceUSD: 529.00,
    rating: 4.8,
    reviewsCount: 4410,
    badge: 'Flash Deal',
    couponCode: 'FLY40',
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/prod-camera.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=4k+mini+gps+camera+drone&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 379.00, url: 'https://www.amazon.com/s?k=4k+mini+gps+camera+drone&tag=yourtag-20', note: 'Fly More Combo Discount' },
      { store: 'AliExpress', priceUSD: 359.00, url: 'https://www.aliexpress.com', note: '3-Battery Global Kit' }
    ],
    shortDesc: 'Sub-249g travel drone with 3-axis mechanical gimbal, 4K HDR video, 10km transmission range, and 38-min flight time.',
    description: 'Capture sweeping aerial travel films anywhere without heavy registration hassle in most regions. Features intelligent Follow-Me tracking, Return-to-Home GPS safety, and Level-5 wind resistance.',
    features: [
      'True 4K HDR 3-axis stabilized gimbal camera',
      'Under 249g ultra-light foldable travel design',
      '38 minutes max flight time per intelligent battery',
      'One-tap QuickShots & GPS auto Return-to-Home'
    ],
    clicks: 1034,
    featured: true,
    flashDeal: true
  },
  {
    id: 'nx-109',
    title: 'CinemaCube Portable 4K Smart Laser Mini Projector (Google TV)',
    category: 'home',
    store: 'eBay',
    priceUSD: 289.00,
    originalPriceUSD: 419.00,
    rating: 4.7,
    reviewsCount: 2890,
    badge: 'Hot Deal',
    couponCode: 'CINE35',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/hero-banner.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=portable+smart+mini+projector&tag=yourtag-20',
    extraOffers: [
      { store: 'eBay', priceUSD: 289.00, url: 'https://www.ebay.com', note: 'Top Rated Global Seller' },
      { store: 'Amazon', priceUSD: 299.00, url: 'https://www.amazon.com/s?k=portable+smart+mini+projector&tag=yourtag-20', note: 'Official Storefront' }
    ],
    shortDesc: 'Project up to a 150-inch crisp cinema screen on any wall with auto-keystone, Netflix built-in, and Dolby dual speakers.',
    description: 'Turn your bedroom ceiling, living room wall, or backyard camping trip into an instant IMAX theater. Built-in 3-hour battery, instant laser autofocus, and Wi-Fi 6 casting.',
    features: [
      'Up to 150" projection size with 600 ANSI lumens brightness',
      'Official Google TV with Netflix, YouTube & Prime Video',
      'Auto-focus & auto-keystone correction in 2 seconds',
      'Dual 10W Dolby Audio speakers + Bluetooth output'
    ],
    clicks: 590,
    featured: false,
    flashDeal: true
  },
  {
    id: 'nx-110',
    title: 'LogiPro MX Vertical Ergonomic Wireless Mouse (Multi-OS)',
    category: 'gaming',
    store: 'Amazon',
    priceUSD: 79.99,
    originalPriceUSD: 109.99,
    rating: 4.8,
    reviewsCount: 6150,
    badge: 'Top Rated',
    couponCode: '',
    image: 'assets/images/prod-keyboard.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=ergonomic+wireless+mouse&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 79.99, url: 'https://www.amazon.com/s?k=ergonomic+wireless+mouse&tag=yourtag-20', note: 'Ships Globally' },
      { store: 'Best Buy', priceUSD: 84.99, url: 'https://www.bestbuy.com', note: 'Pickup & Delivery' }
    ],
    shortDesc: '8K DPI glass-tracking sensor, ultra-quiet magnetic scroll wheel, and USB-C fast charging across 3 computers.',
    description: 'Precision wireless mouse tailored for designers, developers, and marathon office sessions. Smooth Flow cross-computer cursor control lets you copy-paste seamlessly between Windows and macOS.',
    features: [
      '8,000 DPI high-precision sensor works even on glass',
      'MagSpeed electromagnetic scrolling at 1,000 lines/sec',
      '70 days battery life + 1 min charge for 3 hours use',
      'Pair up to 3 devices via Bluetooth or Logi Bolt'
    ],
    clicks: 430,
    featured: false,
    flashDeal: false
  },
  {
    id: 'nx-111',
    title: 'Anker Prime 27,650mAh 250W GaN Laptop & Phone Power Bank',
    category: 'travel',
    store: 'Amazon',
    priceUSD: 129.99,
    originalPriceUSD: 179.99,
    rating: 4.9,
    reviewsCount: 8320,
    badge: 'Best Seller',
    couponCode: 'POWER20',
    image: 'assets/images/prod-backpack.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=250w+laptop+power+bank&tag=yourtag-20',
    extraOffers: [
      { store: 'Amazon', priceUSD: 129.99, url: 'https://www.amazon.com/s?k=250w+laptop+power+bank&tag=yourtag-20', note: 'TSA Airline Approved 99.5Wh' },
      { store: 'AliExpress', priceUSD: 124.00, url: 'https://www.aliexpress.com', note: 'Official Anker Flagship' }
    ],
    shortDesc: 'Charge a MacBook Pro 16" and two phones at full speed simultaneously with smart digital wattage display.',
    description: 'Airline carry-on compliant 99.5Wh high-density power station for digital nomads and international travelers. Recharges from 0% to 100% in just 37 minutes using dual USB-C input.',
    features: [
      '250W total output (2x USB-C PD 3.1 + 1x USB-A)',
      'Real-time smart TFT display + Bluetooth companion app',
      'TSA airline cabin safe capacity (99.54Wh)',
      'ActiveShield 2.0 temperature protection'
    ],
    clicks: 710,
    featured: false,
    flashDeal: true
  },
  {
    id: 'nx-112',
    title: 'PulseRing Gen 3 Titanium Health & Sleep Tracker Smart Ring',
    category: 'wearables',
    store: 'Walmart',
    priceUSD: 199.00,
    originalPriceUSD: 279.00,
    rating: 4.6,
    reviewsCount: 2140,
    badge: 'New Arrival',
    couponCode: 'SLEEP25',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    fallbackImage: 'assets/images/hero-banner.jpg',
    affiliateUrl: 'https://www.amazon.com/s?k=smart+health+sleep+ring&tag=yourtag-20',
    extraOffers: [
      { store: 'Walmart', priceUSD: 199.00, url: 'https://www.walmart.com', note: 'Free Sizing Kit Included' },
      { store: 'Amazon', priceUSD: 209.00, url: 'https://www.amazon.com/s?k=smart+health+sleep+ring&tag=yourtag-20', note: 'No Monthly Subscription!' }
    ],
    shortDesc: 'Zero-subscription titanium smart ring tracking REM/Deep sleep, HRV, recovery readiness, and blood oxygen 24/7.',
    description: 'Prefer wearing a classic luxury analog watch? Slip on this ultra-thin 2.9g titanium ring to capture clinical-grade sleep stages, stress recovery, and daily step metrics without any screen distraction.',
    features: [
      'No recurring monthly app subscription fees',
      '7-day battery life with wireless charging puck',
      '100m water resistance (swim & shower safe)',
      'Ultra-lightweight 2.9g aerospace titanium shell'
    ],
    clicks: 515,
    featured: false,
    flashDeal: false
  }
];

/**
 * Default Ad Monetization Configuration
 * Replace with your Google AdSense Publisher ID (ca-pub-XXXXXXXXXXXXXXXX) or custom sponsor banners via manage.html!
 */
window.NEXA_DEFAULT_ADS = {
  adsenseClientId: '', // e.g. 'ca-pub-1234567890123456'
  adsEnabled: true,
  slots: {
    leaderboard_top: {
      title: 'Global Cloud & Creator Hosting — Launch Your Store in 60 Seconds (Up to 75% Off)',
      subtitle: 'Sponsored Partner Deal • Instant SSL, Global CDN & 24/7 Support',
      ctaText: 'Claim Sponsor Offer ↗',
      targetUrl: 'https://www.amazon.com/gp/bestsellers',
      badge: 'AD • GOOGLE ADSENSE / SPONSORED 728×90',
      bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
      accentColor: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
      customHtml: ''
    },
    in_feed_native: {
      title: 'Amazon Prime Global Week: Extra 30% Off Electronics, Home & Travel Essentials',
      subtitle: 'Advertiser Spotlight • Free Express International Delivery on Eligible Orders Over $49',
      ctaText: 'Shop Prime Deals ↗',
      targetUrl: 'https://www.amazon.com/deals',
      badge: 'SPONSORED AD • NATIVE IN-FEED',
      bgGradient: 'from-orange-600 via-amber-600 to-orange-700',
      accentColor: 'bg-slate-950 text-white hover:bg-slate-800',
      customHtml: ''
    },
    sidebar_rect: {
      title: 'Get $50 Travel & Gear Credit on Global Electronics',
      subtitle: 'Sponsored Banner (300×250 AdSense Ready). Replace with your AdSense unit or direct sponsor!',
      ctaText: 'Learn More ↗',
      targetUrl: 'https://www.amazon.com',
      badge: 'ADVERTISEMENT • 300×250',
      bgGradient: 'from-emerald-900 via-teal-900 to-slate-900',
      accentColor: 'bg-emerald-400 text-slate-950 hover:bg-emerald-300',
      customHtml: ''
    },
    footer_banner: {
      title: 'Reach 100,000+ Global Online Shoppers Every Month — Advertise on NexaFinds',
      subtitle: 'High-intent buyer traffic from USA, UK, Europe, Asia & Australia. Book banner or product spotlight slots.',
      ctaText: 'Partner With Us →',
      targetUrl: 'contact.html#advertise',
      badge: 'AD NETWORK / DIRECT SPONSOR SLOT',
      bgGradient: 'from-slate-800 via-slate-900 to-zinc-900',
      accentColor: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
      customHtml: ''
    }
  }
};
