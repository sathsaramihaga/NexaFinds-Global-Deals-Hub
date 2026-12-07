/**
 * NexaFinds Global — Product Catalog, Categories & Ad Monetization Data
 * Pure static JS data layer (Zero Node.js required).
 * Tip: You can manage products & ads visually in manage.html and export an updated version of this file!
 */

window.NEXA_DEFAULT_CATEGORIES = [
  {
    "id": "electronics",
    "name": "Electronics & Technology",
    "icon": "fa-microchip",
    "countLabel": "Chargers, audio, devices & accessories",
    "color": "from-slate-900 to-slate-700",
    "image": "assets/images/prod-headphones.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=electronics",
    "pageUrl": "categories/electronics.html",
    "seoTitle": "Electronics & Technology Buying Guides",
    "seoDescription": "Explore practical electronics, charging accessories, audio devices and everyday technology. Compare compatibility, safety certifications, warranty terms and seller details before choosing a device.",
    "buyerChecklist": "Check device compatibility, charging standards, supported features, warranty coverage and return terms."
  },
  {
    "id": "wearables",
    "name": "Smartwatches & Wearables",
    "icon": "fa-clock",
    "countLabel": "Smartwatches, fitness bands & wearable tech",
    "color": "from-amber-600 to-orange-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=smart+watches+and+wearables",
    "pageUrl": "categories/wearables.html",
    "seoTitle": "Smartwatches & Wearables",
    "seoDescription": "Discover smartwatches, fitness bands and wearable technology for everyday routines. Compare phone compatibility, battery life, display readability, water-resistance ratings and health-feature limitations.",
    "buyerChecklist": "Confirm iOS or Android compatibility, battery expectations, strap size, water rating and app support."
  },
  {
    "id": "gaming",
    "name": "Gaming Accessories",
    "icon": "fa-gamepad",
    "countLabel": "Keyboards, mice, headsets & controllers",
    "color": "from-indigo-700 to-blue-600",
    "image": "assets/images/prod-keyboard.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=gaming+accessories",
    "pageUrl": "categories/gaming.html",
    "seoTitle": "Gaming Accessories",
    "seoDescription": "Find gaming keyboards, mice, headsets, controllers and desk accessories. A useful setup balances comfort, platform compatibility, durability and the features that matter for the games you play.",
    "buyerChecklist": "Check platform support, connection type, layout, ergonomics, software requirements and warranty."
  },
  {
    "id": "fashion-women",
    "name": "Women's Fashion & Accessories",
    "icon": "fa-bag-shopping",
    "countLabel": "Bags, wallets, footwear & fashion",
    "color": "from-rose-600 to-pink-600",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=women%27s+fashion+bags+wallets+boots",
    "pageUrl": "categories/fashion-women.html",
    "seoTitle": "Women's Fashion & Accessories",
    "seoDescription": "Browse fashion accessories, bags, wallets and footwear ideas. Use size charts and material details rather than relying on product photos alone, and review seller return policies before ordering.",
    "buyerChecklist": "Review exact measurements, material, size charts, care instructions and return eligibility."
  },
  {
    "id": "fashion-men",
    "name": "Men's Fashion & Accessories",
    "icon": "fa-shirt",
    "countLabel": "Clothing, footwear & everyday accessories",
    "color": "from-blue-700 to-indigo-600",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=men%27s+fashion+clothing+shoes+accessories",
    "pageUrl": "categories/fashion-men.html",
    "seoTitle": "Men's Fashion & Accessories",
    "seoDescription": "Explore clothing, shoes, bags and practical everyday accessories. Compare garment measurements, materials, fit notes and care requirements to make more informed choices.",
    "buyerChecklist": "Compare the seller size chart, material composition, fit, care instructions and return policy."
  },
  {
    "id": "boys",
    "name": "Boys' Products",
    "icon": "fa-child",
    "countLabel": "Clothing, accessories, toys & essentials",
    "color": "from-cyan-700 to-sky-600",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=boys+clothing+toys+accessories",
    "pageUrl": "categories/boys.html",
    "seoTitle": "Boys' Products",
    "seoDescription": "Explore clothing, accessories, toys and useful everyday items for boys. Check age guidance, sizing, material information and applicable product safety details before buying.",
    "buyerChecklist": "Check age recommendations, sizing, small-parts warnings, materials and product safety information."
  },
  {
    "id": "home-living",
    "name": "Home & Living",
    "icon": "fa-house",
    "countLabel": "Home essentials, storage & household items",
    "color": "from-emerald-700 to-teal-600",
    "image": "assets/images/prod-espresso.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=home+and+living+essentials",
    "pageUrl": "categories/home-living.html",
    "seoTitle": "Home & Living",
    "seoDescription": "Discover useful household essentials, storage ideas and practical home products. Consider dimensions, assembly, cleaning, durability and whether an item suits your available space.",
    "buyerChecklist": "Measure your space, check dimensions, materials, assembly needs, cleaning and warranty details."
  },
  {
    "id": "home-decor",
    "name": "Home Decor & Lighting",
    "icon": "fa-lightbulb",
    "countLabel": "Wall decor, decorative lights & garden styling",
    "color": "from-yellow-600 to-amber-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=home+decoration+wall+decor+wall+lights",
    "pageUrl": "categories/home-decor.html",
    "seoTitle": "Home Decor & Lighting",
    "seoDescription": "Explore decorative accents, wall decor and lighting ideas for different rooms. Check dimensions, installation requirements, bulb compatibility and electrical specifications before purchase.",
    "buyerChecklist": "Check product dimensions, mounting method, power requirements, bulb type and indoor or outdoor rating."
  },
  {
    "id": "garden-outdoor",
    "name": "Garden & Outdoor",
    "icon": "fa-seedling",
    "countLabel": "Garden tools, outdoor decor & accessories",
    "color": "from-green-700 to-emerald-500",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=garden+outdoor+decor",
    "pageUrl": "categories/garden-outdoor.html",
    "seoTitle": "Garden & Outdoor",
    "seoDescription": "Find garden accessories, outdoor decor and practical tools for maintaining outdoor spaces. Compare materials, weather resistance, maintenance needs and the size of the area you want to improve.",
    "buyerChecklist": "Look for weather-resistant materials, tool dimensions, maintenance instructions and intended use."
  },
  {
    "id": "kitchen-dining",
    "name": "Kitchen & Dining",
    "icon": "fa-utensils",
    "countLabel": "Cookware, utensils, dinnerware & appliances",
    "color": "from-orange-700 to-amber-500",
    "image": "assets/images/prod-espresso.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=kitchen+and+dining",
    "pageUrl": "categories/kitchen-dining.html",
    "seoTitle": "Kitchen & Dining",
    "seoDescription": "Explore cookware, kitchen utensils, dining accessories and small appliances. Prioritize food-contact materials, capacity, cleaning instructions and electrical compatibility for appliances.",
    "buyerChecklist": "Check capacity, material, food-contact guidance, cleaning method and appliance voltage."
  },
  {
    "id": "office-stationery",
    "name": "Office & Stationery",
    "icon": "fa-pen-ruler",
    "countLabel": "Notebooks, pens, desk supplies & organizers",
    "color": "from-slate-700 to-slate-500",
    "image": "assets/images/prod-keyboard.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=office+supplies+stationery",
    "pageUrl": "categories/office-stationery.html",
    "seoTitle": "Office & Stationery",
    "seoDescription": "Discover desk organizers, notebooks, writing supplies and accessories for work or study. Compare dimensions, paper formats, refill availability and build quality for everyday use.",
    "buyerChecklist": "Check size, paper format, compatibility with refills, storage capacity and material quality."
  },
  {
    "id": "books-education",
    "name": "Books & Education",
    "icon": "fa-book-open",
    "countLabel": "Books, learning materials & reference guides",
    "color": "from-violet-700 to-purple-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=books+and+education",
    "pageUrl": "categories/books-education.html",
    "seoTitle": "Books & Education",
    "seoDescription": "Browse books, learning resources and educational materials across a range of subjects. Check edition, publication date, language, format and whether the content matches the learner’s level.",
    "buyerChecklist": "Confirm edition, language, format, publication date and suitability for the intended reader."
  },
  {
    "id": "toys-games",
    "name": "Toys & Games",
    "icon": "fa-puzzle-piece",
    "countLabel": "Toys, games & family activities",
    "color": "from-pink-700 to-rose-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=toys+and+games",
    "pageUrl": "categories/toys-games.html",
    "seoTitle": "Toys & Games",
    "seoDescription": "Explore games, puzzles, creative toys and family activities. Choose products that suit the intended age group and check safety notes, piece counts and supervision requirements.",
    "buyerChecklist": "Check age grading, safety warnings, piece count, materials and supervision requirements."
  },
  {
    "id": "sports-fitness",
    "name": "Sports & Fitness",
    "icon": "fa-dumbbell",
    "countLabel": "Fitness gear, sports goods & training accessories",
    "color": "from-red-700 to-orange-500",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=sports+and+fitness+equipment",
    "pageUrl": "categories/sports-fitness.html",
    "seoTitle": "Sports & Fitness",
    "seoDescription": "Discover fitness accessories and sports equipment for home workouts and outdoor activities. Compare dimensions, resistance levels, weight limits and care instructions before choosing gear.",
    "buyerChecklist": "Check dimensions, weight limits, resistance or size specifications and intended activity."
  },
  {
    "id": "drones",
    "name": "Drones & Accessories",
    "icon": "fa-helicopter",
    "countLabel": "Camera drones, batteries & flight accessories",
    "color": "from-sky-700 to-cyan-500",
    "image": "assets/images/prod-camera.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=drones+and+accessories",
    "pageUrl": "categories/drones.html",
    "seoTitle": "Drones & Accessories",
    "seoDescription": "Explore camera drones and related accessories. Before buying, review local flight rules, battery details, camera specifications, replacement-part availability and the seller’s support policy.",
    "buyerChecklist": "Check local flight regulations, battery details, controller compatibility, camera specs and spare parts."
  },
  {
    "id": "automotive",
    "name": "Automotive",
    "icon": "fa-car",
    "countLabel": "Car accessories, care products & vehicle tools",
    "color": "from-zinc-800 to-slate-600",
    "image": "assets/images/prod-camera.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=automotive+car+accessories",
    "pageUrl": "categories/automotive.html",
    "seoTitle": "Automotive",
    "seoDescription": "Browse car accessories, maintenance items and practical vehicle tools. Verify fitment against your exact vehicle year, make and model, and follow manufacturer safety instructions.",
    "buyerChecklist": "Confirm vehicle fitment, dimensions, installation requirements and safety instructions."
  },
  {
    "id": "electronics-repair",
    "name": "Electronics Repair Tools",
    "icon": "fa-screwdriver-wrench",
    "countLabel": "Repair kits, tools, mats & technician supplies",
    "color": "from-teal-800 to-cyan-600",
    "image": "assets/images/prod-keyboard.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=electronics+repair+tools+and+kits",
    "pageUrl": "categories/electronics-repair.html",
    "seoTitle": "Electronics Repair Tools",
    "seoDescription": "Explore repair kits, work mats and technician tools for electronics servicing. Check tool dimensions, ESD protection claims, included accessories and whether a tool suits the device type.",
    "buyerChecklist": "Check ESD specifications, tool compatibility, included parts, material quality and safe-use guidance."
  },
  {
    "id": "food-grocery",
    "name": "Food & Grocery",
    "icon": "fa-basket-shopping",
    "countLabel": "Pantry items, food & everyday grocery finds",
    "color": "from-lime-700 to-green-500",
    "image": "assets/images/prod-espresso.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=food+and+grocery",
    "pageUrl": "categories/food-grocery.html",
    "seoTitle": "Food & Grocery",
    "seoDescription": "Explore pantry products and grocery ideas. Read ingredient lists, allergen statements, net weight, storage instructions and shipping restrictions for the destination country.",
    "buyerChecklist": "Review ingredients, allergens, expiry or best-before details, package size and shipping restrictions."
  },
  {
    "id": "gifts",
    "name": "Gifts & Gift Ideas",
    "icon": "fa-gift",
    "countLabel": "Gift picks, celebrations & romantic gifts",
    "color": "from-fuchsia-700 to-pink-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=gifts+and+gift+ideas",
    "pageUrl": "categories/gifts.html",
    "seoTitle": "Gifts & Gift Ideas",
    "seoDescription": "Find gift inspiration for celebrations, milestones and everyday occasions. Consider recipient interests, delivery estimates, personalization options and return or exchange conditions.",
    "buyerChecklist": "Check recipient preferences, dimensions, personalization, delivery estimate and return terms."
  },
  {
    "id": "health-personal-care",
    "name": "Health & Personal Care",
    "icon": "fa-heart-pulse",
    "countLabel": "Skincare, hygiene, grooming & general wellness",
    "color": "from-rose-700 to-red-500",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=health+and+personal+care",
    "pageUrl": "categories/health-personal-care.html",
    "seoTitle": "Health & Personal Care",
    "seoDescription": "Explore general personal-care, hygiene and grooming products. Read ingredient and usage information carefully, and consult a qualified professional for health-related decisions.",
    "buyerChecklist": "Review ingredients, intended use, warnings, package size and relevant professional advice."
  },
  {
    "id": "pets",
    "name": "Pet Supplies",
    "icon": "fa-paw",
    "countLabel": "Pet food, toys, grooming & care essentials",
    "color": "from-amber-700 to-yellow-500",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=pet+supplies",
    "pageUrl": "categories/pets.html",
    "seoTitle": "Pet Supplies",
    "seoDescription": "Browse pet accessories, toys, grooming items and everyday essentials. Match products to your pet’s size and needs, and check materials, cleaning requirements and safety warnings.",
    "buyerChecklist": "Check pet size suitability, materials, cleaning, durability and choking or usage warnings."
  },
  {
    "id": "baby",
    "name": "Baby Products",
    "icon": "fa-baby",
    "countLabel": "Baby care, feeding, nursery & everyday essentials",
    "color": "from-sky-600 to-blue-400",
    "image": "assets/images/hero-banner.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=baby+products",
    "pageUrl": "categories/baby.html",
    "seoTitle": "Baby Products",
    "seoDescription": "Explore baby-care, feeding, nursery and everyday essentials. Give priority to age and weight guidance, current safety standards, materials and clear manufacturer instructions.",
    "buyerChecklist": "Check age and weight limits, safety standards, materials, cleaning and manufacturer guidance."
  },
  {
    "id": "musical-instruments",
    "name": "Musical Instruments",
    "icon": "fa-guitar",
    "countLabel": "Guitars, keyboards, drums & audio accessories",
    "color": "from-purple-800 to-indigo-600",
    "image": "assets/images/prod-keyboard.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=musical+instruments",
    "pageUrl": "categories/musical-instruments.html",
    "seoTitle": "Musical Instruments",
    "seoDescription": "Discover instruments and music accessories for beginners and experienced players. Compare dimensions, tuning, connectivity, included accessories and availability of replacement parts.",
    "buyerChecklist": "Check instrument size, tuning, connectivity, included accessories and spare-part availability."
  },
  {
    "id": "travel",
    "name": "Travel Accessories",
    "icon": "fa-suitcase-rolling",
    "countLabel": "Luggage, organizers, travel bags & gadgets",
    "color": "from-cyan-700 to-sky-600",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=travel+accessories+luggage+bags",
    "pageUrl": "categories/travel.html",
    "seoTitle": "Travel Accessories",
    "seoDescription": "Explore luggage, organizers, travel bags and useful travel gadgets. Compare dimensions with airline rules, material durability, security features and compatibility with your itinerary.",
    "buyerChecklist": "Check airline size limits, capacity, weight, materials, security features and destination rules."
  },
  {
    "id": "outdoor-camping",
    "name": "Outdoor & Camping",
    "icon": "fa-tent",
    "countLabel": "Camping tents, hiking gear & outdoor equipment",
    "color": "from-green-800 to-emerald-600",
    "image": "assets/images/prod-backpack.jpg",
    "amazonSearchUrl": "https://www.amazon.com/s?k=outdoor+camping+gear",
    "pageUrl": "categories/outdoor-camping.html",
    "seoTitle": "Outdoor & Camping",
    "seoDescription": "Find camping and hiking essentials for outdoor trips. Review packed dimensions, weather ratings, weight, setup requirements and safety instructions for the conditions you expect.",
    "buyerChecklist": "Check season or weather rating, packed size, weight, setup, materials and safety guidance."
  }
];

window.NEXA_SETTINGS = {
  amazonTag: '',
  siteName: 'NexaFinds Global'
};

window.NEXA_CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.91, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.76, label: 'GBP (£)' },
  LKR: { symbol: 'Rs ', rate: 332.42, label: 'LKR (Rs)' },
  AUD: { symbol: 'A$', rate: 1.51, label: 'AUD (A$)' }
};

window.NEXA_DEFAULT_PRODUCTS = [
  {
    "id": "anker-usbc-60w-2pack",
    "title": "Anker USB-C to USB-C Cable, 60W Fast Charging Cable (2-Pack, 6 ft, Black)",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.7,
    "reviewsCount": 92300,
    "badge": "",
    "couponCode": "",
    "image": "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71k0d1eTetL._AC_UL450_SY450_QL70_.jpg",
    "affiliateUrl": "https://www.amazon.com/dp/B088NRLMPV?plpRedirect=mhFallback&th=1&linkCode=ll2&tag=nexafindsglob-20&linkId=3b071237a63ceddf69bfd35e2dc8bc4f&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
    "shortDesc": "Two 6-foot black USB-C to USB-C cables with up to 60W fast charging support.",
    "description": "Anker USB-C to USB-C charging cable two-pack. The supplied listing details specify 60W charging support and two 6-foot black cables. Check the Amazon listing for current price, compatibility details, stock and delivery options for your location.",
    "features": [
      "Up to 60W charging support",
      "Two USB-C to USB-C cables in the pack",
      "6-foot cable length each",
      "Black colour"
    ],
    "clicks": 0,
    "featured": true,
    "flashDeal": false
  },
  {
    "id": "anker-powerbank-10000-30w",
    "title": "Anker Power Bank, 10,000mAh 30W with USB-C",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.5,
    "reviewsCount": 16135,
    "badge": "",
    "couponCode": "",
    "image": "https://m.media-amazon.com/images/I/61wj4AVKTGL._AC_SL1500_.jpg",
    "affiliateUrl": "https://www.amazon.com/dp/B0CZ9M6X8Q?tag=nexafindsglob-20",
    "shortDesc": "Compact 10,000mAh portable charger with up to 30W USB-C charging.",
    "description": "Anker portable power bank with 10,000mAh capacity and up to 30W USB-C charging. Check the Amazon listing for supported devices, included cable, current price and delivery availability.",
    "features": [
      "10,000mAh battery capacity",
      "Up to 30W USB-C charging",
      "Portable battery pack",
      "Confirm device compatibility before purchase"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "anker-usbc-cable-100w-2pack",
    "title": "Anker USB-C to USB-C Cable, 100W Fast Charging Cable (2-Pack, 6 ft)",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.7,
    "reviewsCount": 35792,
    "badge": "",
    "couponCode": "",
    "image": "https://i5.walmartimages.com/asr/3ffc9c68-17c1-43de-bb71-f823d6d08792.a15da37df8d61fac72db5d60b74ca73b.jpeg",
    "affiliateUrl": "https://www.amazon.com/dp/B09LCJPZ1P?tag=nexafindsglob-20",
    "shortDesc": "Two 6-foot USB-C cables supporting up to 100W charging.",
    "description": "Anker two-pack USB-C to USB-C charging cables. The listing describes up to 100W charging support. Check charger compatibility and note that this cable is not intended for video output.",
    "features": [
      "Two USB-C to USB-C cables",
      "6-foot length",
      "Up to 100W charging support",
      "Not for video output; confirm device needs"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "jbl-vibe-beam-2-earbuds",
    "title": "JBL Vibe Beam 2 Wireless Earbuds",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.1,
    "reviewsCount": 8803,
    "badge": "",
    "couponCode": "",
    "image": "https://datavision.com/cdn/shop/files/04441583-d563-4d33-8707-a44519b167b3.jpg?v=1748446294&width=1920",
    "affiliateUrl": "https://www.amazon.com/dp/B0DN45YMP6?tag=nexafindsglob-20",
    "shortDesc": "True wireless earbuds with active noise cancelling and call microphones.",
    "description": "JBL Vibe Beam 2 wireless earbuds. Listing details mention active noise cancelling, Smart Ambient and microphones for calls. Check the listing for colour, fit, battery specifications and device compatibility.",
    "features": [
      "Active Noise Cancelling",
      "Smart Ambient feature",
      "Multiple microphones for calls",
      "Check battery and fit details on listing"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "samsung-p9-microsd-512gb",
    "title": "Samsung P9 Express microSDXC 512GB for Nintendo Switch 2",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.7,
    "reviewsCount": 2493,
    "badge": "",
    "couponCode": "",
    "image": "https://www.proshop.de/Images/915x900/3422499_efaacc51e9f7.png",
    "affiliateUrl": "https://www.amazon.com/dp/B0FT995SPF?tag=nexafindsglob-20",
    "shortDesc": "512GB Express microSDXC storage card designed for Nintendo Switch 2.",
    "description": "Samsung P9 Express microSDXC 512GB memory card listing for Nintendo Switch 2. Confirm console compatibility, card type and supported capacity from the retailer listing before ordering.",
    "features": [
      "512GB storage capacity",
      "Express microSDXC format",
      "Listed for Nintendo Switch 2",
      "Confirm device compatibility before purchase"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "sony-wh-ch530-headphones",
    "title": "Sony WH-CH530 Wireless On-Ear Bluetooth Headphones",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.6,
    "reviewsCount": 340,
    "badge": "",
    "couponCode": "",
    "image": "https://www.425degree.com/media/catalog/product/cache/16f787c0803d70727d149195af4aa9dd/3/3/33_wh-ch530_black_view_2_1.png",
    "affiliateUrl": "https://www.amazon.com/dp/B0HFB8JYK3?tag=nexafindsglob-20",
    "shortDesc": "Lightweight wireless on-ear headphones with microphone and multipoint connection.",
    "description": "Sony WH-CH530 wireless on-ear headphones. Listing information describes up to 55 hours of battery life, quick charging and multipoint connection. Confirm the exact model and regional listing details before purchase.",
    "features": [
      "Wireless Bluetooth connection",
      "Up to 55 hours battery life stated in listing",
      "Quick charging",
      "Multipoint connection and built-in microphone"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "jbl-flip-5-speaker",
    "title": "JBL Flip 5 Waterproof Portable Bluetooth Speaker",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.8,
    "reviewsCount": 87470,
    "badge": "",
    "couponCode": "",
    "image": "https://pl.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwee11fafe/JBL_Flip5_Acc_Black_006-1605x1605px_Front.png",
    "affiliateUrl": "https://www.amazon.com/dp/B07QK2SPP7?tag=nexafindsglob-20",
    "shortDesc": "Portable Bluetooth speaker with IPX7 waterproof design.",
    "description": "JBL Flip 5 portable Bluetooth speaker. The listing highlights an IPX7 waterproof design. Check the retailer page for battery, charging, colour and current availability.",
    "features": [
      "Portable Bluetooth speaker",
      "IPX7 waterproof rating stated in listing",
      "Compact travel-friendly design",
      "Check charging and battery details on retailer page"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "bose-soundlink-flex-2ndgen",
    "title": "Bose SoundLink Flex Bluetooth Speaker (2nd Gen)",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.7,
    "reviewsCount": 14248,
    "badge": "",
    "couponCode": "",
    "image": "https://bigdeals.lk/uploads/product-option/colors/1753181837_gq-mobiles-bose-soundlink-sound-link-flex-2nd-second-gen-generation-black.webp",
    "affiliateUrl": "https://www.amazon.com/dp/B0D6WD2QSQ?tag=nexafindsglob-20",
    "shortDesc": "Portable waterproof and dustproof Bluetooth speaker with USB-C.",
    "description": "Bose SoundLink Flex (2nd Gen) portable Bluetooth speaker. The listing describes waterproof and dustproof construction, USB-C and up to 12 hours of battery life. Review the listing for exact specifications and availability.",
    "features": [
      "Bluetooth portable speaker",
      "Waterproof and dustproof design stated in listing",
      "USB-C charging",
      "Up to 12 hours battery life stated in listing"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "anker-usbc-hub-7in1",
    "title": "Anker USB-C Hub, 7-in-1 Multi-Port USB Adapter",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.6,
    "reviewsCount": 6436,
    "badge": "",
    "couponCode": "",
    "image": "https://dynsol.pk/cdn/shop/files/AnkerA83D27-in-1USB-CHubPriceinPakistandynsol.pk_51123867-6d6a-41cb-b7a3-09eca3099431.webp?v=1778878108&width=1946",
    "affiliateUrl": "https://www.amazon.com/dp/B0DXJQT19B?tag=nexafindsglob-20",
    "shortDesc": "Seven-port USB-C hub with HDMI, USB data ports and card readers.",
    "description": "Anker 7-in-1 USB-C hub listing describes HDMI output up to 4K at 60Hz, USB data ports and SD/TF card readers. Check laptop USB-C capabilities and power requirements; charger is not included according to the listing.",
    "features": [
      "7-in-1 multi-port adapter",
      "HDMI output up to 4K at 60Hz stated in listing",
      "USB data ports and SD/TF card readers",
      "Charger not included; confirm host-device compatibility"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  },
  {
    "id": "anker-65w-3port-charger",
    "title": "Anker 65W Max 3-Port USB-C Charger Block",
    "category": "electronics",
    "store": "Amazon",
    "priceUSD": null,
    "originalPriceUSD": null,
    "rating": 4.7,
    "reviewsCount": 23130,
    "badge": "",
    "couponCode": "",
    "image": "https://www.uroody.com/cdn/shop/files/A2667113_TD01_V1_1.webp?v=1773048296",
    "affiliateUrl": "https://www.amazon.com/dp/B09C5RG6KV?tag=nexafindsglob-20",
    "shortDesc": "Compact three-port USB-C charger rated up to 65W.",
    "description": "Anker 65W three-port USB-C charger. The listing describes a compact charger with a foldable plug. Check regional plug type, supported charging protocols and device compatibility before ordering.",
    "features": [
      "Up to 65W charging output stated in listing",
      "Three USB-C ports",
      "Compact design with foldable plug stated in listing",
      "Check plug type and device charging requirements"
    ],
    "clicks": 0,
    "featured": false,
    "flashDeal": false
  }
];

/**
 * Default Ad Monetization Configuration
 * Replace with your Google AdSense Publisher ID (ca-pub-XXXXXXXXXXXXXXXX) or custom sponsor banners via manage.html!
 */
window.NEXA_DEFAULT_ADS = {
  adsenseClientId: '', // e.g. 'ca-pub-1234567890123456'
  adsEnabled: false,
  slots: {
    leaderboard_top: {
      title: 'Your Sponsored Placement Here',
      subtitle: 'Add an approved sponsor campaign in Owner Studio',
      ctaText: 'Advertise With Us ↗',
      targetUrl: 'contact.html#advertise',
      badge: 'SPONSORED PLACEMENT',
      bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
      accentColor: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
      adsenseSlotId: '',
      customHtml: ''
    },
    in_feed_native: {
      title: 'Discover featured products and partner offers',
      subtitle: 'Retailer prices, shipping and availability are confirmed on the retailer website',
      ctaText: 'Explore Products ↗',
      targetUrl: 'products.html',
      badge: 'FEATURED PLACEMENT',
      bgGradient: 'from-orange-600 via-amber-600 to-orange-700',
      accentColor: 'bg-slate-950 text-white hover:bg-slate-800',
      adsenseSlotId: '',
      customHtml: ''
    },
    sidebar_rect: {
      title: 'Advertise your brand on NexaFinds',
      subtitle: 'Contact us to discuss a sponsored placement',
      ctaText: 'Learn More ↗',
      targetUrl: 'contact.html#advertise',
      badge: 'SPONSORED PLACEMENT',
      bgGradient: 'from-emerald-900 via-teal-900 to-slate-900',
      accentColor: 'bg-emerald-400 text-slate-950 hover:bg-emerald-300',
      adsenseSlotId: '',
      customHtml: ''
    },
    footer_banner: {
      title: 'Reach shoppers through NexaFinds Global Deals Hub',
      subtitle: 'Ask about available banner and product spotlight opportunities',
      ctaText: 'Partner With Us →',
      targetUrl: 'contact.html#advertise',
      badge: 'AD NETWORK / DIRECT SPONSOR SLOT',
      bgGradient: 'from-slate-800 via-slate-900 to-zinc-900',
      accentColor: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
      adsenseSlotId: '',
      customHtml: ''
    }
  }
};
