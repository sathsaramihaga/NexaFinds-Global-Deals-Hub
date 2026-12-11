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

// AliExpress affiliate links supplied by the site owner. Jewelry is configured for Canada + United States;
// all other links in this collection are configured for United States only.
window.NEXA_ALIEXPRESS_LINKS = [
  {
    "id": "electronics",
    "label": "Electronics",
    "url": "https://s.click.aliexpress.com/e/_c3ipbqUv",
    "shipTo": "United States",
    "categoryIds": [
      "electronics"
    ],
    "pageFiles": [
      "electronics.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "womens-clothing",
    "label": "Women's Clothing / Fashion",
    "url": "https://s.click.aliexpress.com/e/_c4VFiTat",
    "shipTo": "United States",
    "categoryIds": [
      "fashion-women"
    ],
    "pageFiles": [
      "fashion-women.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "home-garden",
    "label": "Home & Garden",
    "url": "https://s.click.aliexpress.com/e/_c45IB069",
    "shipTo": "United States",
    "categoryIds": [
      "home-living",
      "garden-outdoor"
    ],
    "pageFiles": [
      "home-living.html",
      "garden-outdoor.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "computers-office",
    "label": "Computers & Office",
    "url": "https://s.click.aliexpress.com/e/_c4XLeCH7",
    "shipTo": "United States",
    "categoryIds": [
      "electronics",
      "office-stationery"
    ],
    "pageFiles": [
      "electronics.html",
      "office-stationery.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "beauty-health",
    "label": "Beauty & Health",
    "url": "https://s.click.aliexpress.com/e/_c4nsqkLB",
    "shipTo": "United States",
    "categoryIds": [
      "health-personal-care"
    ],
    "pageFiles": [
      "health-personal-care.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "sports-entertainment",
    "label": "Sports & Entertainment",
    "url": "https://s.click.aliexpress.com/e/_c350PxRx",
    "shipTo": "United States",
    "categoryIds": [
      "sports-fitness"
    ],
    "pageFiles": [
      "sports-fitness.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "toys-hobbies",
    "label": "Toys & Hobbies",
    "url": "https://s.click.aliexpress.com/e/_c3wMhSFX",
    "shipTo": "United States",
    "categoryIds": [
      "toys-games"
    ],
    "pageFiles": [
      "toys-games.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "shoes",
    "label": "Shoes",
    "url": "https://s.click.aliexpress.com/e/_c42k2cGv",
    "shipTo": "United States",
    "categoryIds": [
      "fashion-women",
      "fashion-men"
    ],
    "pageFiles": [
      "fashion-women.html",
      "fashion-men.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "jewelry",
    "label": "Jewelry",
    "url": "https://s.click.aliexpress.com/e/_c3FdwqFf",
    "shipTo": "Canada + United States",
    "categoryIds": [
      "fashion-women"
    ],
    "pageFiles": [
      "fashion-women.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "home-appliances",
    "label": "Home Appliances",
    "url": "https://s.click.aliexpress.com/e/_c4VhDbzJ",
    "shipTo": "United States",
    "categoryIds": [
      "kitchen-dining",
      "home-living"
    ],
    "pageFiles": [
      "kitchen-dining.html",
      "home-living.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "home-improvement",
    "label": "Home Improvement",
    "url": "https://s.click.aliexpress.com/e/_c3dWlqI9",
    "shipTo": "United States",
    "categoryIds": [
      "home-living",
      "home-decor",
      "garden-outdoor"
    ],
    "pageFiles": [
      "home-living.html",
      "home-decor.html",
      "garden-outdoor.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "furniture",
    "label": "Furniture",
    "url": "https://s.click.aliexpress.com/e/_c4CF2wdj",
    "shipTo": "United States",
    "categoryIds": [
      "home-living"
    ],
    "pageFiles": [
      "home-living.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "luggage-bags",
    "label": "Luggage & Bags",
    "url": "https://s.click.aliexpress.com/e/_c39EnDlP",
    "shipTo": "United States",
    "categoryIds": [
      "travel",
      "fashion-women",
      "fashion-men"
    ],
    "pageFiles": [
      "travel.html",
      "fashion-women.html",
      "fashion-men.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "lighting",
    "label": "Lighting",
    "url": "https://s.click.aliexpress.com/e/_c38YLcA5",
    "shipTo": "United States",
    "categoryIds": [
      "home-decor"
    ],
    "pageFiles": [
      "home-decor.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "automotive-accessories",
    "label": "Automotive & Accessories",
    "url": "https://s.click.aliexpress.com/e/_c3yLETVf",
    "shipTo": "United States",
    "categoryIds": [
      "automotive"
    ],
    "pageFiles": [
      "automotive.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "electronic-components",
    "label": "Electronic Components & Supplies",
    "url": "https://s.click.aliexpress.com/e/_c2u48zCl",
    "shipTo": "United States",
    "categoryIds": [
      "electronics",
      "electronics-repair"
    ],
    "pageFiles": [
      "electronics.html",
      "electronics-repair.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "office-school",
    "label": "Office & School Supplies",
    "url": "https://s.click.aliexpress.com/e/_c2QrgYOz",
    "shipTo": "United States",
    "categoryIds": [
      "office-stationery"
    ],
    "pageFiles": [
      "office-stationery.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "mother-kids",
    "label": "Mother & Kids",
    "url": "https://s.click.aliexpress.com/e/_c3wuS7wZ",
    "shipTo": "United States",
    "categoryIds": [
      "baby",
      "boys"
    ],
    "pageFiles": [
      "baby.html",
      "boys.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "weddings-events",
    "label": "Weddings & Events",
    "url": "https://s.click.aliexpress.com/e/_c3wrZPCz",
    "shipTo": "United States",
    "categoryIds": [
      "gifts"
    ],
    "pageFiles": [
      "gifts.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "food",
    "label": "Food",
    "url": "https://s.click.aliexpress.com/e/_c3XNQ4yt",
    "shipTo": "United States",
    "categoryIds": [
      "food-grocery"
    ],
    "pageFiles": [
      "food-grocery.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "watches",
    "label": "Watches",
    "url": "https://s.click.aliexpress.com/e/_c3lYniyv",
    "shipTo": "United States",
    "categoryIds": [
      "wearables"
    ],
    "pageFiles": [
      "wearables.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "mens-clothing",
    "label": "Men's Clothing",
    "url": "https://s.click.aliexpress.com/e/_c4SpPJPx",
    "shipTo": "United States",
    "categoryIds": [
      "fashion-men"
    ],
    "pageFiles": [
      "fashion-men.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "fashion-accessories",
    "label": "Fashion Accessories",
    "url": "https://s.click.aliexpress.com/e/_c3He9xrx",
    "shipTo": "United States",
    "categoryIds": [
      "fashion-women",
      "fashion-men"
    ],
    "pageFiles": [
      "fashion-women.html",
      "fashion-men.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "pet-supplies",
    "label": "Pet Supplies",
    "url": "https://s.click.aliexpress.com/e/_c388LJrx",
    "shipTo": "United States",
    "categoryIds": [
      "pets"
    ],
    "pageFiles": [
      "pets.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "travel-accessories",
    "label": "Travel Accessories",
    "url": "https://s.click.aliexpress.com/e/_c3jpnLcH",
    "shipTo": "United States",
    "categoryIds": [
      "travel"
    ],
    "pageFiles": [
      "travel.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "outdoor-camping",
    "label": "Outdoor & Camping",
    "url": "https://s.click.aliexpress.com/e/_c4LrIKxR",
    "shipTo": "United States",
    "categoryIds": [
      "outdoor-camping"
    ],
    "pageFiles": [
      "outdoor-camping.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "mobile-phones",
    "label": "Mobile Phones & Accessories",
    "url": "https://s.click.aliexpress.com/e/_c4WdEGid",
    "shipTo": "United States",
    "categoryIds": [
      "electronics"
    ],
    "pageFiles": [
      "electronics.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "gaming",
    "label": "Gaming",
    "url": "https://s.click.aliexpress.com/e/_c4kQ9oYD",
    "shipTo": "United States",
    "categoryIds": [
      "gaming"
    ],
    "pageFiles": [
      "gaming.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "garden-supplies",
    "label": "Garden Supplies",
    "url": "https://s.click.aliexpress.com/e/_c2wUyCRf",
    "shipTo": "United States",
    "categoryIds": [
      "garden-outdoor"
    ],
    "pageFiles": [
      "garden-outdoor.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  },
  {
    "id": "beauty-tools",
    "label": "Beauty Tools",
    "url": "https://s.click.aliexpress.com/e/_c3keepzJ",
    "shipTo": "United States",
    "categoryIds": [
      "health-personal-care"
    ],
    "pageFiles": [
      "health-personal-care.html"
    ],
    "trackingId": "default",
    "network": "AliExpress"
  }
];

window.NEXA_SETTINGS = {
  amazonTag: 'nexafindsglob-20',
  siteName: 'NexaFinds Global'
};

window.NEXA_CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.91, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.76, label: 'GBP (£)' },
  LKR: { symbol: 'Rs ', rate: 332.42, label: 'LKR (Rs)' },
  AUD: { symbol: 'A$', rate: 1.51, label: 'AUD (A$)' }
};

window.NEXA_DEFAULT_PRODUCTS = [];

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
