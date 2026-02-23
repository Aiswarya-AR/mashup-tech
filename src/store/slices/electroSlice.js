import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // ── Hero Slides ────────────────────────────────────────────────────────────
  slides: [
    { id: 1, badge: '🔥 Black Friday Sale', title: 'Next-Gen Laptops',      subtitle: 'Up to 60% off — Performance for Everyone',      cta: 'Shop Laptops', emoji: '💻', bg: 'linear-gradient(135deg, #0f172a 30%, #1e3a8a)' },
    { id: 2, badge: '⚡ Flash Deal',        title: 'Latest Smartphones',    subtitle: 'Galaxy & iPhone — Starting from $399',            cta: 'Shop Phones', emoji: '📱', bg: 'linear-gradient(135deg, #0f172a 30%, #1e1b4b)' },
    { id: 3, badge: '✨ New Arrival',       title: 'Pro Audio Gear',         subtitle: 'Studio-Quality Sound for Every Budget',           cta: 'Shop Audio',  emoji: '🎧', bg: 'linear-gradient(135deg, #0f172a 30%, #064e3b)' },
  ],

  // ── Sidebar Categories ─────────────────────────────────────────────────────
  sidebarCategories: [
    { id: 1, icon: '📱', label: 'Smartphones' },
    { id: 2, icon: '💻', label: 'Laptops' },
    { id: 3, icon: '📺', label: 'TVs' },
    { id: 4, icon: '🎧', label: 'Audio' },
    { id: 5, icon: '📷', label: 'Cameras' },
    { id: 6, icon: '⌚', label: 'Wearables' },
    { id: 7, icon: '🎮', label: 'Gaming' },
    { id: 8, icon: '🖨️', label: 'Printers' },
  ],

  // ── Promo Strip ────────────────────────────────────────────────────────────
  promoItems: [
    { id: 1, icon: '🚚', text: 'Free 2-Day Shipping', sub: 'on orders over $50' },
    { id: 2, icon: '🔒', text: '2-Year Warranty',     sub: 'on all products' },
    { id: 3, icon: '🔄', text: '30-Day Returns',      sub: 'hassle-free' },
    { id: 4, icon: '💬', text: '24/7 Expert Support', sub: 'call or chat anytime' },
  ],

  // ── Featured Phones ────────────────────────────────────────────────────────
  phones: [
    { id: 1,  emoji: '📱', brand: 'Samsung', name: 'Galaxy S25 Ultra 512GB – Titanium Black',         rating: 4.9, reviews: 1243, price: '$1,199', oldPrice: '$1,399', discount: 14, badge: 'Best Seller', badgeType: 'blue', specs: ['6.8" AMOLED 120Hz', 'Snapdragon 8 Gen 4', '200MP Camera'] },
    { id: 2,  emoji: '📱', brand: 'Apple',   name: 'iPhone 16 Pro Max 256GB – Desert Titanium',       rating: 4.9, reviews: 2012, price: '$1,099', oldPrice: '$1,199', discount: 8,  badge: 'Hot',         badgeType: 'red',  specs: ['6.7" Super Retina XDR', 'A18 Pro chip', '48MP Main Camera'] },
    { id: 3,  emoji: '📱', brand: 'Google',  name: 'Pixel 9 Pro 128GB – Hazel',                       rating: 4.7, reviews: 456,  price: '$799',   oldPrice: '$999',   discount: 20,                                           specs: ['6.3" LTPO OLED', 'Google Tensor G4', '50MP Camera AI'] },
    { id: 4,  emoji: '📱', brand: 'OnePlus', name: 'OnePlus 13 256GB – Midnight Ocean',               rating: 4.8, reviews: 312,  price: '$699',   oldPrice: '$799',   discount: 13, badge: 'New',         badgeType: 'green',specs: ['6.82" LTPO 120Hz', 'Snapdragon 8 Elite', '50MP Hasselblad'] },
    { id: 5,  emoji: '📱', brand: 'Xiaomi',  name: 'Redmi Note 14 Pro 256GB – Aurora Purple',         rating: 4.6, reviews: 890,  price: '$399',   oldPrice: '$499',   discount: 20,                                           specs: ['6.67" AMOLED 120Hz', 'MediaTek Dimensity 7300', '200MP Camera'] },
  ],

  // ── Laptops ────────────────────────────────────────────────────────────────
  laptops: [
    { id: 6,  emoji: '💻', brand: 'Apple',  name: 'MacBook Pro 14" M4 Pro – 16GB/512GB Space Black',  rating: 4.9, reviews: 678,  price: '$1,799', oldPrice: '$1,999', discount: 10, badge: 'Top Rated',     badgeType: 'blue',  specs: ['M4 Pro 14-core', '16GB Unified Memory', '512GB SSD, 22hr battery'] },
    { id: 7,  emoji: '💻', brand: 'Dell',   name: 'XPS 15 Core i9 – OLED 4K Touch 32GB',              rating: 4.8, reviews: 345,  price: '$2,199', oldPrice: '$2,599', discount: 15,                                             specs: ['Core i9-14900HK', 'RTX 4070', '3.5K OLED Touch'] },
    { id: 8,  emoji: '💻', brand: 'ASUS',   name: 'ROG Zephyrus G16 – 240Hz Gaming Laptop',           rating: 4.8, reviews: 521,  price: '$1,599', oldPrice: '$1,899', discount: 16, badge: 'Gamer Pick',    badgeType: 'red',   specs: ['Ryzen 9 8945HS', 'RTX 4080', '240Hz QHD Display'] },
    { id: 9,  emoji: '💻', brand: 'Lenovo', name: 'ThinkPad X1 Carbon Gen 12 – Business Ultra',       rating: 4.7, reviews: 234,  price: '$1,399', oldPrice: '$1,699', discount: 18,                                             specs: ['Core Ultra 7', '32GB RAM', 'Carbon Fibre 1.12kg'] },
    { id: 10, emoji: '💻', brand: 'HP',     name: 'Spectre x360 14" OLED 2-in-1 – Nightfall Black',   rating: 4.7, reviews: 189,  price: '$1,299', oldPrice: '$1,499', discount: 13, badge: 'Editors Choice', badgeType: 'amber', specs: ['Core Ultra 5', '16GB LPDDR5', '2.8K OLED Touch'] },
  ],

  // ── Audio ──────────────────────────────────────────────────────────────────
  audio: [
    { id: 11, emoji: '🎧', brand: 'Sony',  name: 'WH-1000XM6 Wireless Noise Cancelling Headphones',  rating: 4.9, reviews: 3421, price: '$299', oldPrice: '$399', discount: 25, badge: 'Award Winner', badgeType: 'blue' },
    { id: 12, emoji: '🎧', brand: 'Apple', name: 'AirPods Pro 3rd Gen – Active Noise Cancellation',   rating: 4.8, reviews: 4567, price: '$199', oldPrice: '$249', discount: 20, badge: 'Best Seller',  badgeType: 'blue' },
    { id: 13, emoji: '🔊', brand: 'Sonos', name: 'Era 300 Spatial Audio Speaker – Bluetooth 5.0',     rating: 4.7, reviews: 654,  price: '$399', oldPrice: '$449', discount: 11 },
    { id: 14, emoji: '🎧', brand: 'Bose',  name: 'QuietComfort Ultra Earbuds – Immersive Audio',      rating: 4.8, reviews: 876,  price: '$249', oldPrice: '$299', discount: 17, badge: 'Hot',          badgeType: 'red' },
    { id: 15, emoji: '🔊', brand: 'JBL',   name: 'Flip 7 Portable Bluetooth Speaker – Waterproof',   rating: 4.6, reviews: 2341, price: '$129', oldPrice: '$149', discount: 13 },
  ],

  // ── Cart ───────────────────────────────────────────────────────────────────
  cartCount: 4,
};

const electroSlice = createSlice({
  name: 'electro',
  initialState,
  reducers: {
    setCartCount(state, action) {
      state.cartCount = action.payload;
    },
  },
});

export const { setCartCount } = electroSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────────
export const selectElectroSlides            = (state) => state.electro.slides;
export const selectElectroSidebarCategories = (state) => state.electro.sidebarCategories;
export const selectElectroPromoItems        = (state) => state.electro.promoItems;
export const selectElectroPhones            = (state) => state.electro.phones;
export const selectElectroLaptops           = (state) => state.electro.laptops;
export const selectElectroAudio             = (state) => state.electro.audio;
export const selectElectroCartCount         = (state) => state.electro.cartCount;

export default electroSlice.reducer;
