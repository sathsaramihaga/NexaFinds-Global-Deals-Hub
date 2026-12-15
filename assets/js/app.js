/**
 * NexaFinds Global — Core Application Engine
 * Handles Store State, Multi-Currency, Affiliate Click Tracking, AdSense/Sponsor Ad Slots,
 * Wishlist Drawer, Quick-View Modal, Global Header & Footer across all pages.
 */

(function () {
  const STORAGE_KEYS = {
    PRODUCTS: 'nexafinds_products_v1',
    ADS: 'nexafinds_ads_v1',
    SETTINGS: 'nexafinds_settings_v1',
    RATES: 'nexafinds_rates_v1',
    WISHLIST: 'nexafinds_wishlist_v1',
    CURRENCY: 'nexafinds_currency_v1',
    CLICKS: 'nexafinds_clicks_v1',
    AD_STATS: 'nexafinds_ad_stats_v1'
  };

  const RATES_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

  const NexaApp = {
    // --- Settings & Affiliate Tag Helper ---
    getSettings() {
      const defaults = window.NEXA_SETTINGS || { amazonTag: 'nexafindsglob-20', siteName: 'NexaFinds Global' };
      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}') || {};
      } catch (e) {
        console.warn('Could not read settings:', e);
      }
      return { ...defaults, ...saved, ...(window.NEXA_CLOUD_SETTINGS || {}) };
    },

    saveSettings(settings) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    },

    resetSettings() {
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    },

    buildAffiliateUrl(rawUrl) {
      if (!rawUrl) return '#';
      try {
        const parsed = new URL(rawUrl, window.location.origin);
        if (!['http:', 'https:'].includes(parsed.protocol)) return '#';
        const host = parsed.hostname.toLowerCase();
        if (host.includes('amazon.') || host.includes('amzn.')) {
          const { amazonTag = '' } = this.getSettings();
          const cleanTag = String(amazonTag || 'nexafindsglob-20').trim();
          if (cleanTag) parsed.searchParams.set('tag', cleanTag);
          else if (parsed.searchParams.get('tag') === 'yourtag-20') parsed.searchParams.delete('tag');
        }
        return parsed.toString();
      } catch {
        return rawUrl.replace(/([?&])tag=yourtag-20(&?)/g, (match, lead, tail) => tail ? lead : '');
      }
    },

    // --- Data Accessors ---
    getProducts() {
      // The shared Supabase catalogue is the single source of truth.
      // Never resurrect stale browser-cache or sample products when the cloud list is empty.
      return Array.isArray(window.NEXA_CLOUD_PRODUCTS)
        ? window.NEXA_CLOUD_PRODUCTS.filter((product) => product && product.isActive !== false)
        : [];
    },

    saveProducts(products) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    },

    resetProducts() {
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    },

    getCategories() {
      return window.NEXA_CLOUD_CATEGORIES || window.NEXA_DEFAULT_CATEGORIES;
    },

    getAdsConfig() {
      if (window.NEXA_CLOUD_ADS) return JSON.parse(JSON.stringify(window.NEXA_CLOUD_ADS));
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.ADS);
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.warn('Could not read ads config:', e);
      }
      return JSON.parse(JSON.stringify(window.NEXA_DEFAULT_ADS));
    },

    saveAdsConfig(config) {
      localStorage.setItem(STORAGE_KEYS.ADS, JSON.stringify(config));
    },

    resetAdsConfig() {
      localStorage.removeItem(STORAGE_KEYS.ADS);
    },

    // --- Currency & Live Exchange Rates ---
    applyCachedRates() {
      try {
        const cached = JSON.parse(localStorage.getItem(STORAGE_KEYS.RATES) || 'null');
        if (cached && cached.rates) {
          Object.keys(window.NEXA_CURRENCIES).forEach((code) => {
            if (typeof cached.rates[code] === 'number' && cached.rates[code] > 0) {
              window.NEXA_CURRENCIES[code].rate = cached.rates[code];
            }
          });
          return cached;
        }
      } catch {}
      return null;
    },

    async syncExchangeRates(force = false) {
      const cached = this.applyCachedRates();
      const now = Date.now();
      if (!force && cached && cached.updatedAt && now - cached.updatedAt < RATES_CACHE_TTL_MS) {
        this.updateRatesStatusUI(cached.updatedAt, false);
        return cached;
      }

      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && data.rates) {
          const filtered = {};
          Object.keys(window.NEXA_CURRENCIES).forEach((code) => {
            if (typeof data.rates[code] === 'number' && data.rates[code] > 0) {
              window.NEXA_CURRENCIES[code].rate = data.rates[code];
              filtered[code] = data.rates[code];
            }
          });
          const payload = { updatedAt: now, rates: filtered };
          localStorage.setItem(STORAGE_KEYS.RATES, JSON.stringify(payload));
          this.updateRatesStatusUI(now, true);
          window.dispatchEvent(new CustomEvent('nexa:currencyChanged', { detail: this.getCurrency() }));
          return payload;
        }
      } catch (err) {
        console.warn('Live FX sync unavailable, using fallback rates:', err);
        this.updateRatesStatusUI(cached?.updatedAt || null, false);
      }
      return null;
    },

    updateRatesStatusUI(timestamp, isLive) {
      document.querySelectorAll('[data-fx-status]').forEach((el) => {
        if (isLive && timestamp) {
          const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          el.innerHTML = `<span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>Cached FX Rates (Updated ${timeStr})`;
        } else {
          el.innerHTML = `<span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5"></span>Standard FX Rates`;
        }
      });
    },

    getCurrency() {
      return localStorage.getItem(STORAGE_KEYS.CURRENCY) || 'USD';
    },

    setCurrency(code) {
      if (window.NEXA_CURRENCIES[code]) {
        localStorage.setItem(STORAGE_KEYS.CURRENCY, code);
        window.dispatchEvent(new CustomEvent('nexa:currencyChanged', { detail: code }));
        this.showToast(`Currency updated to ${window.NEXA_CURRENCIES[code].label}`);
      }
    },

    formatPrice(usdAmount) {
      if (usdAmount === null || usdAmount === undefined || usdAmount === '' || !Number.isFinite(Number(usdAmount)) || Number(usdAmount) <= 0) {
        return 'Check price with retailer';
      }
      const code = this.getCurrency();
      const cur = window.NEXA_CURRENCIES[code] || window.NEXA_CURRENCIES.USD;
      const converted = Number(usdAmount) * cur.rate;
      if (code === 'LKR') {
        return `${cur.symbol}${Math.round(converted).toLocaleString()}`;
      }
      return `${cur.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    },

    getDiscountPercent(price, originalPrice) {
      const current = Number(price);
      const original = Number(originalPrice);
      if (!Number.isFinite(current) || !Number.isFinite(original) || current <= 0 || original <= current) return 0;
      return Math.round(((original - current) / original) * 100);
    },

    // --- Wishlist ---
    getWishlist() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]');
      } catch {
        return [];
      }
    },

    isWishlisted(productId) {
      return this.getWishlist().includes(productId);
    },

    toggleWishlist(productId) {
      let list = this.getWishlist();
      if (list.includes(productId)) {
        list = list.filter((id) => id !== productId);
        this.showToast('Removed from Saved Deals');
      } else {
        list.push(productId);
        this.showToast('Saved to your Wishlist!');
      }
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(list));
      this.updateWishlistBadges();
      this.renderWishlistDrawer();
      window.dispatchEvent(new CustomEvent('nexa:wishlistUpdated', { detail: list }));
    },

    updateWishlistBadges() {
      const count = this.getWishlist().length;
      document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
        el.textContent = count;
        el.classList.toggle('hidden', count === 0);
      });
    },

    // --- Affiliate Click & Ad Analytics ---
    trackAffiliateClick(productId, storeName) {
      // Public visitors must never update the products table directly.
      // The Edge Function validates the active product, applies rate limits,
      // records the event, and atomically increments the shared database count.
      const endpoint = 'https://olvxgccgrvimvxalgkpk.supabase.co/functions/v1/track-affiliate-click';
      const publishableKey = 'sb_publishable_X8P6EoDqyPwKJVwhJ63RUQ_TUHDcUZU';

      try {
        fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': publishableKey
          },
          body: JSON.stringify({ product_id: String(productId || ''), store: String(storeName || '') }),
          keepalive: true
        }).then((response) => {
          if (!response.ok) {
            console.warn('Affiliate click could not be recorded:', response.status);
          }
        }).catch((error) => {
          console.warn('Affiliate click tracking request failed:', error);
        });
      } catch (error) {
        console.warn('Affiliate click tracking could not start:', error);
      }

      this.showToast(`Opening ${storeName || 'retailer'} website in a new tab.`);
    },

    trackAdClick(slotId) {
      try {
        const stats = JSON.parse(localStorage.getItem(STORAGE_KEYS.AD_STATS) || '{"impressions":0,"clicks":0,"bySlot":{}}');
        stats.clicks = (stats.clicks || 0) + 1;
        stats.bySlot[slotId] = stats.bySlot[slotId] || { impressions: 0, clicks: 0 };
        stats.bySlot[slotId].clicks += 1;
        localStorage.setItem(STORAGE_KEYS.AD_STATS, JSON.stringify(stats));
      } catch {}
    },

    trackAdImpression(slotId) {
      try {
        const stats = JSON.parse(localStorage.getItem(STORAGE_KEYS.AD_STATS) || '{"impressions":0,"clicks":0,"bySlot":{}}');
        stats.impressions = (stats.impressions || 0) + 1;
        stats.bySlot[slotId] = stats.bySlot[slotId] || { impressions: 0, clicks: 0 };
        stats.bySlot[slotId].impressions += 1;
        localStorage.setItem(STORAGE_KEYS.AD_STATS, JSON.stringify(stats));
      } catch {}
    },

    getAdStats() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.AD_STATS) || '{"impressions":0,"clicks":0,"bySlot":{}}');
      } catch {
        return { impressions: 0, clicks: 0, bySlot: {} };
      }
    },

    // --- Toast Notification ---
    showToast(message, type = 'dark') {
      let container = document.getElementById('nexa-toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'nexa-toast-container';
        container.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none';
        document.body.appendChild(container);
      }

      const bgClass =
        type === 'success'
          ? 'bg-emerald-600 text-white'
          : type === 'error'
          ? 'bg-rose-600 text-white'
          : 'bg-slate-900 text-white';

      const toast = document.createElement('div');
      toast.className = `toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border border-white/10 text-sm font-medium ${bgClass}`;
      toast.innerHTML = `
        <i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check text-amber-400'}"></i>
        <span>${this.escapeHtml(message)}</span>
      `;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 250);
      }, 2800);
    },

    escapeHtml(str) {
      if (str === undefined || str === null) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    },

    copyText(text, label = 'Copied to clipboard!') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => this.showToast(label, 'success'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        this.showToast(label, 'success');
      }
    },

    // --- Store Badge Styling ---
    getStoreBadge(store) {
      const map = {
        Amazon: 'bg-amber-100 text-amber-900 border-amber-200',
        AliExpress: 'bg-rose-100 text-rose-800 border-rose-200',
        eBay: 'bg-blue-100 text-blue-800 border-blue-200',
        Walmart: 'bg-sky-100 text-sky-900 border-sky-200',
        'Best Buy': 'bg-yellow-100 text-yellow-900 border-yellow-300'
      };
      return map[store] || 'bg-slate-100 text-slate-800 border-slate-200';
    },

    // --- Product Card Component ---
    renderProductCard(product) {
      const discount = this.getDiscountPercent(product.priceUSD, product.originalPriceUSD);
      const saved = this.isWishlisted(product.id);
      const fallback = product.fallbackImage || 'assets/images/hero-banner.jpg';
      const storeClasses = this.getStoreBadge(product.store);
      const imageMarkup = product.image
        ? '<img src="' + this.escapeHtml(product.image) + '" alt="' + this.escapeHtml(product.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + this.escapeHtml(fallback) + '\';" class="product-img w-full h-full object-cover" />'
        : '<div class="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-rose-50 via-white to-orange-50 text-slate-500"><i class="fa-solid fa-shirt text-6xl text-rose-300"></i><span class="text-xs font-semibold">View product photos</span></div>';
      const ratingMarkup = Number(product.rating) > 0 && Number(product.reviewsCount) > 0
        ? '<div class="flex items-center gap-1"><i class="fa-solid fa-star text-amber-400"></i><span class="font-bold text-slate-800">' + Number(product.rating).toFixed(1) + '</span><span>(' + Number(product.reviewsCount).toLocaleString() + ')</span></div>'
        : '<span class="text-xs text-slate-500">Rating not verified</span>';

      return `
        <article class="product-card group bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col h-full">
          <div class="relative aspect-square bg-slate-100 overflow-hidden">
            <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="block w-full h-full">${imageMarkup}</a>
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
              ${discount > 0 ? `<span class="px-2.5 py-1 rounded-full bg-rose-600 text-white text-xs font-bold shadow-sm">-${discount}%</span>` : ''}
              ${product.badge ? `<span class="px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur text-white text-xs font-semibold">${this.escapeHtml(product.badge)}</span>` : ''}
            </div>
            <div class="absolute top-3 right-3 flex flex-col gap-2">
              <button type="button" onclick="NexaApp.toggleWishlist('${this.escapeHtml(product.id)}')" aria-label="Save product" class="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center transition hover:scale-110 ${saved ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'}"><i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i></button>
              <button type="button" onclick="NexaApp.openQuickView('${this.escapeHtml(product.id)}')" aria-label="Quick view" class="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center text-slate-600 hover:text-slate-950 transition hover:scale-110"><i class="fa-regular fa-eye"></i></button>
            </div>
            <div class="absolute bottom-3 left-3"><span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold shadow-sm ${storeClasses}"><i class="fa-solid fa-store text-[10px]"></i> ${this.escapeHtml(product.store)}</span></div>
          </div>
          <div class="p-4 sm:p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
              ${ratingMarkup}
              <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full"><i class="fa-solid fa-earth-americas mr-1"></i>Check shipping</span>
            </div>
            <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="font-display font-bold text-slate-900 text-base leading-snug line-clamp-2 hover:text-orange-600 transition mb-2">${this.escapeHtml(product.title)}</a>
            <p class="text-xs text-slate-500 line-clamp-2 mb-4">${this.escapeHtml(product.shortDesc || product.description || '')}</p>
            <p class="text-[10px] text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-2 py-1.5 mb-2">Confirm current price, rating and availability with ${this.escapeHtml(product.store || 'the retailer')}.</p>
            <div class="mt-auto pt-3 border-t border-slate-100">
              <div class="flex items-baseline justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span class="text-xl font-extrabold text-slate-900 whitespace-nowrap">${product.priceUSD != null ? this.formatPrice(product.priceUSD) : 'See price on Amazon'}</span>
                  ${product.priceUSD != null && product.originalPriceUSD != null && product.originalPriceUSD > product.priceUSD ? `<span class="text-xs text-slate-400 line-through whitespace-nowrap">${this.formatPrice(product.originalPriceUSD)}</span>` : ''}
                </div>
                ${product.couponCode ? `<button type="button" onclick="NexaApp.copyText('${this.escapeHtml(product.couponCode)}', 'Coupon copied!')" class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">${this.escapeHtml(product.couponCode)}</button>` : ''}
              </div>
              <div class="grid grid-cols-5 gap-2">
                <a href="${this.escapeHtml(this.buildAffiliateUrl(product.affiliateUrl))}" target="_blank" rel="noopener noreferrer sponsored" onclick="NexaApp.trackAffiliateClick('${this.escapeHtml(product.id)}', '${this.escapeHtml(product.store)}')" class="col-span-4 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-sm hover:shadow transition"><span>Buy on ${this.escapeHtml(product.store)}</span><i class="fa-solid fa-arrow-up-right-from-square text-xs"></i></a>
                <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="col-span-1 inline-flex items-center justify-center rounded-xl border border-slate-200 hover:border-slate-400 text-slate-700 hover:bg-slate-50 transition" title="Full Details"><i class="fa-solid fa-circle-info"></i></a>
              </div>
            </div>
          </div>
        </article>
      `;
    },

    // --- AdSense Script Loader & Ad Slot Renderer ---
    initAdSense(clientId) {
      if (!clientId || !/^ca-pub-\d{10,}$/.test(clientId.trim())) return;
      const cleanId = clientId.trim();
      if (document.querySelector(`script[data-nexa-adsense="${cleanId}"]`)) return;
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cleanId)}`;
      s.crossOrigin = 'anonymous';
      s.setAttribute('data-nexa-adsense', cleanId);
      document.head.appendChild(s);
    },

    renderAdSlots() {
      const config = this.getAdsConfig();
      const clientId = (config.adsenseClientId || '').trim();
      if (config.adsEnabled && clientId) {
        this.initAdSense(clientId);
      }
      const containers = document.querySelectorAll('[data-ad-slot]');

      containers.forEach((el) => {
        const slotId = el.getAttribute('data-ad-slot');
        if (!config.adsEnabled) {
          el.innerHTML = '';
          el.classList.add('hidden');
          return;
        }
        el.classList.remove('hidden');

        const slot = config.slots[slotId] || window.NEXA_DEFAULT_ADS.slots[slotId];
        if (!slot) return;

        this.trackAdImpression(slotId);

        // Priority 1: Live Google AdSense Unit (when both Publisher ID & Slot ID are configured)
        if (clientId && slot.adsenseSlotId && slot.adsenseSlotId.trim().length > 0) {
          el.innerHTML = `
            <div class="ad-slot-wrapper p-3 text-center">
              <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Advertisement</div>
              <ins class="adsbygoogle"
                   style="display:block"
                   data-ad-client="${this.escapeHtml(clientId)}"
                   data-ad-slot="${this.escapeHtml(slot.adsenseSlotId.trim())}"
                   data-ad-format="auto"
                   data-full-width-responsive="true"></ins>
            </div>
          `;
          try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          } catch {}
          return;
        }

        // Priority 2: Custom AdSense / HTML code pasted in manage.html
        if (slot.customHtml && slot.customHtml.trim().length > 0) {
          el.innerHTML = `
            <div class="ad-slot-wrapper p-3 text-center">
              <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Advertisement</div>
              <div class="ad-custom-container">${slot.customHtml}</div>
            </div>
          `;
          return;
        }

        const isSidebar = slotId === 'sidebar_rect';
        if (isSidebar) {
          el.innerHTML = `
            <div class="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-gradient-to-br ${this.escapeHtml(slot.bgGradient)} text-white p-5 relative">
              <div class="flex items-center justify-between mb-3">
                <span class="ad-badge px-2 py-0.5 rounded bg-white/15 text-white/90 font-semibold">${this.escapeHtml(slot.badge)}</span>
                <a href="manage.html#ads" class="text-[11px] text-white/60 hover:text-white underline">Edit Ad</a>
              </div>
              <h4 class="font-display font-bold text-lg leading-snug mb-2">${this.escapeHtml(slot.title)}</h4>
              <p class="text-xs text-slate-200/90 leading-relaxed mb-4">${this.escapeHtml(slot.subtitle)}</p>
              <a href="${this.escapeHtml(slot.targetUrl)}" target="${slot.targetUrl.startsWith('http') ? '_blank' : '_self'}" rel="noopener sponsored" onclick="NexaApp.trackAdClick('${slotId}')" class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition ${this.escapeHtml(slot.accentColor)}">
                ${this.escapeHtml(slot.ctaText)}
              </a>
            </div>
          `;
        } else {
          el.innerHTML = `
            <div class="rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 bg-gradient-to-r ${this.escapeHtml(slot.bgGradient)} text-white p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="ad-badge px-2 py-0.5 rounded bg-white/15 text-white/90 font-semibold">${this.escapeHtml(slot.badge)}</span>
                  <a href="manage.html#ads" class="text-[11px] text-white/60 hover:text-white underline">Configure AdSense / Sponsor</a>
                </div>
                <h4 class="font-display font-bold text-base sm:text-lg leading-snug">${this.escapeHtml(slot.title)}</h4>
                <p class="text-xs sm:text-sm text-slate-200/90 mt-0.5">${this.escapeHtml(slot.subtitle)}</p>
              </div>
              <a href="${this.escapeHtml(slot.targetUrl)}" target="${slot.targetUrl.startsWith('http') ? '_blank' : '_self'}" rel="noopener sponsored" onclick="NexaApp.trackAdClick('${slotId}')" class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow transition ${this.escapeHtml(slot.accentColor)}">
                ${this.escapeHtml(slot.ctaText)}
              </a>
            </div>
          `;
        }
      });
    },

    // --- Quick View Modal ---
    openQuickView(productId) {
      const product = this.getProducts().find((p) => p.id === productId);
      if (!product) return;

      let modal = document.getElementById('nexa-quickview-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'nexa-quickview-modal';
        modal.className = 'fixed inset-0 z-[90] hidden items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm';
        document.body.appendChild(modal);
      }

      const discount = this.getDiscountPercent(product.priceUSD, product.originalPriceUSD);
      const fallback = product.fallbackImage || 'assets/images/hero-banner.jpg';

      modal.innerHTML = `
        <div class="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 relative animate-[toastSlideUp_0.2s_ease-out]">
          <button type="button" onclick="NexaApp.closeQuickView()" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition">
            <i class="fa-solid fa-xmark text-lg"></i>
          </button>
          <div class="grid md:grid-cols-2">
            <div class="bg-slate-100 aspect-square md:aspect-auto flex items-center justify-center p-4">
              <img src="${this.escapeHtml(product.image)}" onerror="this.onerror=null;this.src='${this.escapeHtml(fallback)}';" alt="${this.escapeHtml(product.title)}" class="w-full h-full object-cover rounded-2xl max-h-96" />
            </div>
            <div class="p-6 sm:p-8 flex flex-col">
              <div class="flex items-center gap-2 mb-2">
                <span class="px-2.5 py-1 rounded-lg border text-xs font-bold ${this.getStoreBadge(product.store)}">${this.escapeHtml(product.store)}</span>
                ${discount > 0 ? `<span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-bold">Save ${discount}%</span>` : ''}
              </div>
              <h3 class="font-display font-extrabold text-xl text-slate-900 leading-snug mb-2">${this.escapeHtml(product.title)}</h3>
              <div class="flex items-center gap-2 text-sm text-slate-500 mb-4">
                <span class="text-amber-400"><i class="fa-solid fa-star"></i></span>
                <span class="font-bold text-slate-800">${product.rating}</span>
                <span>• ${Number(product.reviewsCount || 100).toLocaleString()} Global Reviews</span>
              </div>
              <p class="text-sm text-slate-600 leading-relaxed mb-4">${this.escapeHtml(product.description || product.shortDesc)}</p>
              <ul class="space-y-1.5 mb-6 text-xs text-slate-600">
                ${(product.features || []).slice(0, 3).map((f) => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-emerald-500 mt-0.5"></i><span>${this.escapeHtml(f)}</span></li>`).join('')}
              </ul>
              <div class="mt-auto pt-4 border-t border-slate-100">
                <div class="flex items-baseline gap-3 mb-4">
                  <span class="text-2xl font-extrabold text-slate-900">${this.formatPrice(product.priceUSD)}</span>
                  ${product.priceUSD != null && product.originalPriceUSD != null && product.originalPriceUSD > product.priceUSD ? `<span class="text-sm text-slate-400 line-through">${this.formatPrice(product.originalPriceUSD)}</span>` : ''}
                </div>
                <div class="flex flex-col sm:flex-row gap-2.5">
                  <a href="${this.escapeHtml(this.buildAffiliateUrl(product.affiliateUrl))}" target="_blank" rel="noopener noreferrer sponsored" onclick="NexaApp.trackAffiliateClick('${this.escapeHtml(product.id)}', '${this.escapeHtml(product.store)}')" class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow transition">
                    <span>Buy Now on ${this.escapeHtml(product.store)}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                  </a>
                  <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm transition">
                    Full Page
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      modal.onclick = (e) => {
        if (e.target === modal) this.closeQuickView();
      };
    },

    closeQuickView() {
      const modal = document.getElementById('nexa-quickview-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    },

    // --- Wishlist Drawer ---
    openWishlistDrawer() {
      let drawer = document.getElementById('nexa-wishlist-drawer');
      if (!drawer) {
        drawer = document.createElement('div');
        drawer.id = 'nexa-wishlist-drawer';
        drawer.className = 'fixed inset-0 z-[95] hidden justify-end bg-slate-950/50 backdrop-blur-xs';
        drawer.innerHTML = `
          <div class="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div class="p-5 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-heart text-rose-500"></i>
                <h3 class="font-display font-bold text-lg text-slate-900">Saved Global Deals</h3>
              </div>
              <button type="button" onclick="NexaApp.closeWishlistDrawer()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div id="nexa-wishlist-items" class="flex-1 overflow-y-auto p-5 space-y-3"></div>
            <div class="p-5 border-t border-slate-200 bg-slate-50">
              <a href="products.html" class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition">
                Explore More Products <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        `;
        drawer.onclick = (e) => {
          if (e.target === drawer) this.closeWishlistDrawer();
        };
        document.body.appendChild(drawer);
      }
      this.renderWishlistDrawer();
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
    },

    closeWishlistDrawer() {
      const drawer = document.getElementById('nexa-wishlist-drawer');
      if (drawer) {
        drawer.classList.add('hidden');
        drawer.classList.remove('flex');
      }
    },

    renderWishlistDrawer() {
      const container = document.getElementById('nexa-wishlist-items');
      if (!container) return;

      const ids = this.getWishlist();
      const products = this.getProducts().filter((p) => ids.includes(p.id));

      if (products.length === 0) {
        container.innerHTML = `
          <div class="text-center py-12">
            <div class="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              <i class="fa-regular fa-heart"></i>
            </div>
            <p class="font-semibold text-slate-800 mb-1">No saved deals yet</p>
            <p class="text-xs text-slate-500">Tap the heart icon on any product to bookmark it for later.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = products
        .map((p) => {
          const fallback = p.fallbackImage || 'assets/images/hero-banner.jpg';
          return `
            <div class="flex gap-3 p-3 rounded-xl border border-slate-200 bg-white">
              <img src="${this.escapeHtml(p.image)}" onerror="this.onerror=null;this.src='${this.escapeHtml(fallback)}';" class="w-20 h-20 rounded-lg object-cover bg-slate-100 shrink-0" />
              <div class="flex-1 min-w-0">
                <a href="product-detail.html?id=${encodeURIComponent(p.id)}" class="font-semibold text-sm text-slate-900 line-clamp-2 hover:text-orange-600">${this.escapeHtml(p.title)}</a>
                <div class="text-sm font-extrabold text-slate-900 mt-1">${this.formatPrice(p.priceUSD)}</div>
                <div class="flex items-center gap-2 mt-2">
                  <a href="${this.escapeHtml(this.buildAffiliateUrl(p.affiliateUrl))}" target="_blank" rel="noopener sponsored" onclick="NexaApp.trackAffiliateClick('${this.escapeHtml(p.id)}', '${this.escapeHtml(p.store)}')" class="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400">
                    Buy on ${this.escapeHtml(p.store)} ↗
                  </a>
                  <button type="button" onclick="NexaApp.toggleWishlist('${this.escapeHtml(p.id)}')" class="text-xs text-rose-600 hover:underline ml-auto">Remove</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    },

    // --- AliExpress category affiliate links ---
    renderAliExpressCategoryLinks() {
      const links = window.NEXA_ALIEXPRESS_LINKS || [];
      const pageFile = window.location.pathname.split('/').pop().toLowerCase();
      const matches = links.filter((item) => Array.isArray(item.pageFiles) && item.pageFiles.includes(pageFile));
      const main = document.querySelector('main');
      if (!main || !matches.length || main.querySelector('[data-nexa-aliexpress-links]')) return;

      const section = document.createElement('section');
      section.setAttribute('data-nexa-aliexpress-links', '');
      section.className = 'bg-white rounded-3xl border border-slate-200 p-6 sm:p-8';
      section.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span class="text-xs uppercase tracking-widest font-bold text-emerald-700">AliExpress affiliate offers</span>
            <h2 class="font-display text-2xl font-bold mt-1">Shop this category on AliExpress</h2>
            <p class="text-sm text-slate-600 mt-2">Choose a relevant shopping category below. The retailer confirms products, shipping destinations, prices and availability.</p>
          </div>
          <span class="text-xs text-slate-500">Tracking ID: default</span>
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          ${matches.map((item) => `
            <a href="${this.escapeHtml(item.url)}" target="_blank" rel="nofollow sponsored noopener noreferrer" class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 px-4 py-3 transition">
              <span class="min-w-0">
                <strong class="block text-sm text-slate-900">${this.escapeHtml(item.label)}</strong>
                <span class="block text-xs text-slate-500 mt-1">Ship to: ${this.escapeHtml(item.shipTo)}</span>
              </span>
              <span class="shrink-0 text-sm font-bold text-emerald-700">Shop ↗</span>
            </a>
          `).join('')}
        </div>
      `;

      const disclosure = main.querySelector('section.text-xs');
      if (disclosure) {
        const note = document.createElement('p');
        note.className = 'mt-2';
        note.textContent = 'Some links on this page use AliExpress affiliate tracking URLs. Any commission depends on account eligibility and AliExpress programme terms; qualifying purchases may earn a commission at no additional cost to the buyer.';
        disclosure.appendChild(note);
        main.insertBefore(section, disclosure);
      } else {
        main.appendChild(section);
      }
    },

    // --- Shared Header & Footer Injection ---
    renderShell(activePage) {
      const headerHost = document.getElementById('nexa-header');
      const footerHost = document.getElementById('nexa-footer');
      const currentCurrency = this.getCurrency();

      const navItems = [
        { id: 'home', label: 'Home', href: 'index.html' },
        { id: 'products', label: 'All Products', href: 'products.html' },
        { id: 'deals', label: 'Hot Deals', href: 'deals.html', badge: 'LIVE' },
        { id: 'categories', label: 'Categories', href: 'categories.html' },
        { id: 'about', label: 'About & Ads', href: 'about.html' },
        { id: 'contact', label: 'Contact', href: 'contact.html' },
        { id: 'manage', label: 'Owner Studio', href: 'manage.html', icon: 'fa-sliders' }
      ];

      if (headerHost) {
        headerHost.innerHTML = `
          <!-- Top Global Bar -->
          <div class="bg-slate-950 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
            <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-soft-pulse"></span>
                <span>Worldwide shopping made easier • Discover products from leading global retailers</span>
              </div>
              <div class="flex items-center gap-4">
                <a href="affiliate-disclosure.html" class="hover:text-amber-400 transition hidden sm:inline">Affiliate Disclosure</a>
                <a href="manage.html" class="text-amber-400 hover:text-amber-300 font-semibold transition">
                  <i class="fa-solid fa-user-gear mr-1"></i>Owner Studio
                </a>
              </div>
            </div>
          </div>

          <!-- Main Sticky Navbar -->
          <header class="sticky top-0 z-50 glass-header border-b border-slate-200/80 shadow-xs">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16 gap-3">
                <!-- Brand Logo -->
                <a href="index.html" class="flex items-center gap-2.5 shrink-0">
                  <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-amber-400 shadow-md">
                    <i class="fa-solid fa-bag-shopping text-lg"></i>
                  </div>
                  <div>
                    <span class="font-display font-extrabold text-xl tracking-tight text-slate-900">Nexa<span class="text-orange-500">Finds</span></span>
                    <span class="block text-[10px] uppercase tracking-widest text-slate-500 font-semibold -mt-1">Global Deals Hub</span>
                  </div>
                </a>

                <!-- Global Search -->
                <form onsubmit="NexaApp.handleGlobalSearch(event)" class="hidden md:flex flex-1 max-w-2xl mx-5">
                  <div class="relative w-full">
                    <input
                      type="search"
                      id="global-search-input"
                      placeholder="Search products, brands and categories..."
                      class="w-full pl-4 pr-11 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none text-sm transition"
                    />
                    <button type="submit" aria-label="Search" class="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-slate-900 hover:bg-orange-500 text-white flex items-center justify-center transition">
                      <i class="fa-solid fa-magnifying-glass text-xs"></i>
                    </button>
                  </div>
                </form>

                <!-- Right Controls -->
                <div class="flex items-center gap-2 sm:gap-3">
                  <!-- Currency Selector -->
                  <select
                    aria-label="Select Currency"
                    onchange="NexaApp.setCurrency(this.value)"
                    class="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:border-slate-300 focus:outline-none cursor-pointer"
                  >
                    ${Object.entries(window.NEXA_CURRENCIES)
                      .map(([code, info]) => `<option value="${code}" ${code === currentCurrency ? 'selected' : ''}>${info.label}</option>`)
                      .join('')}
                  </select>

                  <!-- Wishlist Button -->
                  <button
                    type="button"
                    onclick="NexaApp.openWishlistDrawer()"
                    class="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition"
                  >
                    <i class="fa-regular fa-heart text-rose-500"></i>
                    <span class="hidden sm:inline">Saved</span>
                    <span data-wishlist-count class="hidden px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold leading-none">0</span>
                  </button>

                  <!-- Mobile Menu Toggle -->
                  <button
                    type="button"
                    onclick="document.getElementById('mobile-nav-menu').classList.toggle('hidden')"
                    aria-label="Toggle Menu"
                    class="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                  >
                    <i class="fa-solid fa-bars"></i>
                  </button>
                </div>
              </div>

              <!-- Desktop Navigation Links -->
              <nav class="hidden lg:flex items-center gap-1 pb-2.5 overflow-x-auto">
                ${navItems
                  .map((item) => {
                    const isActive = activePage === item.id;
                    return `
                      <a href="${item.href}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                      isActive ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }">
                        ${item.icon ? `<i class="fa-solid ${item.icon} text-xs ${isActive ? 'text-amber-400' : 'text-orange-500'}"></i>` : ''}
                        <span>${item.label}</span>
                        ${item.badge ? `<span class="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[9px] font-extrabold leading-none">${item.badge}</span>` : ''}
                      </a>
                    `;
                  })
                  .join('')}
              </nav>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobile-nav-menu" class="hidden lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
              <form onsubmit="NexaApp.handleGlobalSearch(event)" class="flex gap-2">
                <input
                  type="search"
                  id="mobile-search-input"
                  placeholder="Search global deals..."
                  class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <button type="submit" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold">Go</button>
              </form>
              <div class="grid grid-cols-2 gap-2">
                ${navItems
                  .map((item) => {
                    const isActive = activePage === item.id;
                    return `<a href="${item.href}" class="px-3 py-2.5 rounded-xl text-sm font-semibold ${isActive ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'}">${item.label}</a>`;
                  })
                  .join('')}
              </div>
            </div>
          </header>
        `;
      }

      if (footerHost) {
        footerHost.innerHTML = `
          <footer class="bg-slate-950 text-slate-300 pt-14 pb-8 mt-16 border-t border-slate-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
                <div>
                  <a href="index.html" class="flex items-center gap-2.5 mb-4">
                    <div class="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950">
                      <i class="fa-solid fa-bag-shopping"></i>
                    </div>
                    <span class="font-display font-extrabold text-xl text-white">Nexa<span class="text-amber-400">Finds</span></span>
                  </a>
                  <p class="text-sm text-slate-400 leading-relaxed mb-4">
                    Discover selected products and retailer offers from Amazon, AliExpress, eBay & Walmart for shoppers worldwide.
                  </p>

                </div>

                <div>
                  <h4 class="font-display font-bold text-white mb-4">Explore Marketplace</h4>
                  <ul class="list-none m-0 p-0 space-y-2.5 text-sm">
                    <li><a href="products.html" class="hover:text-amber-400 transition">All Curated Products</a></li>
                    <li><a href="deals.html" class="hover:text-amber-400 transition">Today's Flash Deals</a></li>
                    <li><a href="categories.html" class="hover:text-amber-400 transition">Shop by Category</a></li>
                    <li><a href="products.html?store=Amazon" class="hover:text-amber-400 transition">Amazon Top Picks</a></li>
                    <li><a href="products.html?store=AliExpress" class="hover:text-amber-400 transition">AliExpress Global Bargains</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-display font-bold text-white mb-4">Monetization & Owner Tools</h4>
                  <ul class="list-none m-0 p-0 space-y-2.5 text-sm">
                    <li><a href="manage.html" class="text-amber-400 hover:text-amber-300 font-semibold transition">Owner Studio (Add Links & Photos)</a></li>
                    <li><a href="manage.html#ads" class="hover:text-amber-400 transition">Google AdSense & Banner Setup</a></li>
                    <li><a href="contact.html#advertise" class="hover:text-amber-400 transition">Advertise With Us (Media Kit)</a></li>
                    <li><a href="about.html#disclosure" class="hover:text-amber-400 transition">Affiliate Disclosure</a></li>
                    <li><a href="contact.html" class="hover:text-amber-400 transition">Support & Partnerships</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-display font-bold text-white mb-4">Global Deal Alerts</h4>
                  <p class="text-xs text-slate-400 mb-3">Get notified when flagship tech & lifestyle prices drop by 30%+.</p>
                  <form onsubmit="event.preventDefault(); NexaApp.showToast('Newsletter sign-up is not connected yet.');" class="flex items-center gap-2 w-full">
                    <input type="email" required placeholder="you@email.com" class="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:border-amber-400 outline-none" />
                    <button type="submit" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shrink-0">Join</button>
                  </form>
                  <p class="text-[11px] text-slate-500 mt-3 leading-relaxed">
                    Some links may be affiliate links. If you make a qualifying purchase through them, we may earn a commission at no additional cost to you.
                  </p>
                </div>
              </div>

              <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                <p>© ${new Date().getFullYear()} NexaFinds Global. Built with HTML & Tailwind CSS (100% Static — No Node.js).</p>
                <div class="flex flex-wrap items-center gap-4">
                  <span data-fx-status class="inline-flex items-center text-[11px] text-slate-400"></span>
                  <a href="privacy.html" class="hover:text-slate-300">Privacy Policy</a>
                  <a href="terms.html" class="hover:text-slate-300">Terms</a>
                  <a href="manage.html" class="text-amber-400">Admin Panel</a>
                </div>
              </div>
            </div>
          </footer>
        `;
      }

      this.renderAliExpressCategoryLinks();
      this.updateWishlistBadges();
      this.renderAdSlots();
      this.syncExchangeRates();
    },

    handleGlobalSearch(event) {
      event.preventDefault();
      const desktopVal = document.getElementById('global-search-input')?.value?.trim();
      const mobileVal = document.getElementById('mobile-search-input')?.value?.trim();
      const q = desktopVal || mobileVal || '';
      if (!q) {
        this.showToast('Enter a product name to search global marketplaces.');
        return;
      }
      window.location.href = `marketplace-search.html?q=${encodeURIComponent(q)}`;
    }
  };

  window.NexaApp = NexaApp;

  // Public catalogue sync: Owner Studio writes to Supabase, so every visitor
  // must read the same active products instead of relying on browser storage.
  (function loadSharedCatalogue() {
    window.NEXA_CLOUD_PRODUCTS_READY = false;
    window.NEXA_CLOUD_ERROR = null;
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0';
    script.onload = async () => {
      try {
        const client = window.supabase.createClient(
          'https://olvxgccgrvimvxalgkpk.supabase.co',
          'sb_publishable_X8P6EoDqyPwKJVwhJ63RUQ_TUHDcUZU'
        );
        const { data, error } = await client.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false });
        if (error) throw error;
        window.NEXA_CLOUD_PRODUCTS = (data || []).map((row) => {
          const storedFeatures = Array.isArray(row.features) ? row.features : [];
          const sizes = storedFeatures.filter((v) => String(v).startsWith('__NEXA_SIZE__:')).flatMap((v) => String(v).slice(14).split(',')).map((v) => v.trim()).filter(Boolean);
          const colors = storedFeatures.filter((v) => String(v).startsWith('__NEXA_COLOR__:')).flatMap((v) => String(v).slice(15).split(',')).map((v) => v.trim()).filter(Boolean);
          return {
            id: row.id, title: row.title, category: row.category_id || '', store: row.store || 'Amazon',
            priceUSD: row.price_usd == null ? null : Number(row.price_usd),
            originalPriceUSD: row.original_price_usd == null ? null : Number(row.original_price_usd),
            rating: row.rating == null ? 0 : Number(row.rating), reviewsCount: Number(row.reviews_count || 0),
            badge: row.badge || '', couponCode: row.coupon_code || '', image: row.image || '',
            affiliateUrl: row.affiliate_url || '', shortDesc: row.short_desc || '', description: row.description || '',
            features: storedFeatures.filter((v) => !String(v).startsWith('__NEXA_SIZE__:') && !String(v).startsWith('__NEXA_COLOR__:')),
            sizes, colors, clicks: Number(row.clicks || 0), featured: !!row.featured, flashDeal: !!row.flash_deal,
            isActive: row.is_active !== false,
            extraOffers: Array.isArray(row.extra_offers) ? row.extra_offers.map((offer) => ({
              store: String(offer.store || ''),
              priceUSD: offer.priceUSD == null ? null : Number(offer.priceUSD),
              url: String(offer.url || ''),
              note: String(offer.note || '')
            })) : []
          };
        });
        // Load shared site configuration from the same cloud database.
        const [settingsResult, categoriesResult, currenciesResult, adsResult] = await Promise.all([
          client.from('site_settings').select('setting_key,setting_value'),
          client.from('categories').select('*').order('sort_order', { ascending: true }),
          client.from('currencies').select('code,name,rate'),
          client.from('ads').select('*').order('sort_order', { ascending: true })
        ]);
        if (!settingsResult.error) {
          window.NEXA_CLOUD_SETTINGS = Object.fromEntries((settingsResult.data || []).map((row) => [row.setting_key, row.setting_value]));
        }
        if (!categoriesResult.error && Array.isArray(categoriesResult.data) && categoriesResult.data.length) {
          window.NEXA_CLOUD_CATEGORIES = categoriesResult.data.map((row) => ({
            id: row.id, name: row.name, icon: row.icon || '', countLabel: row.count_label || '',
            color: row.color || '', image: row.image || '', amazonSearchUrl: row.amazon_search_url || '',
            pageUrl: row.page_url || '', seoTitle: row.seo_title || '', seoDescription: row.seo_description || '',
            buyerChecklist: row.buyer_checklist || ''
          }));
        }
        if (!currenciesResult.error) {
          (currenciesResult.data || []).forEach((row) => {
            if (window.NEXA_CURRENCIES[row.code] && Number(row.rate) > 0) {
              window.NEXA_CURRENCIES[row.code].rate = Number(row.rate);
            }
          });
          window.dispatchEvent(new CustomEvent('nexa:currencyChanged'));
        }
        if (!adsResult.error && Array.isArray(adsResult.data)) {
          const defaults = JSON.parse(JSON.stringify(window.NEXA_DEFAULT_ADS));
          (adsResult.data || []).forEach((row) => {
            defaults.slots[row.id] = {
              ...(defaults.slots[row.id] || {}),
              title: row.title || '', subtitle: row.subtitle || '', ctaText: row.cta_text || '',
              targetUrl: row.target_url || '', badge: row.badge || '', bgGradient: row.bg_gradient || '',
              accentColor: row.accent_color || '', adsenseSlotId: row.adsense_slot_id || '',
              customHtml: row.custom_html || '', enabled: !!row.is_enabled
            };
          });
          defaults.adsEnabled = (adsResult.data || []).some((row) => row.is_enabled);
          defaults.adsenseClientId = window.NEXA_CLOUD_SETTINGS?.adsenseClientId || '';
          window.NEXA_CLOUD_ADS = defaults;
        }
        window.NEXA_CLOUD_PRODUCTS_READY = true;
        window.NEXA_CLOUD_ERROR = null;
        window.dispatchEvent(new CustomEvent('nexa:configUpdated'));
        window.dispatchEvent(new CustomEvent('nexa:productsUpdated'));
      } catch (error) {
        console.warn('Shared product catalogue could not be loaded. Check Supabase public SELECT policy:', error);
        window.NEXA_CLOUD_PRODUCTS = [];
        window.NEXA_CLOUD_PRODUCTS_READY = true;
        window.NEXA_CLOUD_ERROR = error?.message || 'The shared product catalogue could not be loaded.';
        window.dispatchEvent(new CustomEvent('nexa:productsUpdated'));
      }
    };
    script.onerror = () => {
      console.warn('Supabase client library could not be loaded.');
      window.NEXA_CLOUD_PRODUCTS = [];
      window.NEXA_CLOUD_PRODUCTS_READY = true;
      window.NEXA_CLOUD_ERROR = 'The Supabase client library could not be loaded.';
      window.dispatchEvent(new CustomEvent('nexa:productsUpdated'));
    };
    if (window.supabase?.createClient) script.onload();
    else document.head.appendChild(script);
  })();

})();
