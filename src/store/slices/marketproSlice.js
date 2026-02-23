import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // ── Hero Slides ────────────────────────────────────────────────────────────
  slides: [
    {
      id: 1,
      badge: '🔥 Limited Offer',
      title: 'Top Deals on Electronics',
      subtitle: 'Laptops, Phones & More — Up to 60% Off',
      cta: 'Shop Electronics',
      bg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
      emoji: '💻📱⌚',
    },
    {
      id: 2,
      badge: '✨ New Arrivals',
      title: 'Fashion Forward Collection',
      subtitle: 'Trendy Styles for Every Season & Every Budget',
      cta: 'Explore Fashion',
      bg: 'linear-gradient(135deg, #fdf4ff 0%, #e9d5ff 100%)',
      emoji: '👗👠👜',
    },
  ],

  // ── Sidebar Categories ─────────────────────────────────────────────────────
  sidebarCategories: [
    { id: 1, icon: '💻', label: 'Electronics' },
    { id: 2, icon: '👗', label: 'Fashion' },
    { id: 3, icon: '🥦', label: 'Grocery' },
    { id: 4, icon: '🏠', label: 'Home & Garden' },
    { id: 5, icon: '⚽', label: 'Sports & Outdoors' },
    { id: 6, icon: '🧸', label: 'Toys & Games' },
    { id: 7, icon: '💄', label: 'Beauty & Health' },
    { id: 8, icon: '📚', label: 'Books & Media' },
    { id: 9, icon: '🔧', label: 'Tools & Hardware' },
    { id: 10, icon: '🐾', label: 'Pets & Animals' },
  ],

  // ── Deal Features ──────────────────────────────────────────────────────────
  dealFeatures: [
    { id: 1, icon: '🚚', title: 'Free Shipping', sub: 'Orders over $50' },
    { id: 2, icon: '🔄', title: 'Easy Returns', sub: '30-day return policy' },
    { id: 3, icon: '🔒', title: 'Secure Payment', sub: '100% guaranteed' },
    { id: 4, icon: '🌟', title: 'Top Quality', sub: 'Verified vendors only' },
  ],

  // ── Trending Electronics ───────────────────────────────────────────────────
  trendingProducts: [
    { id: 1, emoji: '💻', name: 'Ultra Slim Laptop 15.6" – Core i7 16GB RAM', vendor: 'TechZone', rating: 4.8, reviews: 234, price: '$899', oldPrice: '$1,199', badge: 'Hot Deal', badgeColor: 'red' },
    { id: 2, emoji: '📱', name: 'Flagship Smartphone 256GB – Triple Camera', vendor: 'TechZone', rating: 4.9, reviews: 512, price: '$649', oldPrice: '$799', badge: 'Best Seller', badgeColor: 'orange' },
    { id: 3, emoji: '⌚', name: 'Smart Watch Pro – Health & Fitness Tracker', vendor: 'GadgetHub', rating: 4.7, reviews: 189, price: '$249', oldPrice: '$349', badge: 'New', badgeColor: 'green' },
    { id: 4, emoji: '🎧', name: 'Noise Cancelling Wireless Headphones', vendor: 'AudioMax', rating: 4.8, reviews: 320, price: '$179', oldPrice: '$229' },
    { id: 5, emoji: '📷', name: 'Mirrorless Camera Kit – 24MP Body + Lens', vendor: 'PhotoPro', rating: 4.9, reviews: 98, price: '$1,099', oldPrice: '$1,399', badge: 'Deal', badgeColor: 'red' },
  ],

  // ── Fashion Products ───────────────────────────────────────────────────────
  fashionProducts: [
    { id: 6,  emoji: '👗', name: "Women's Maxi Dress – Floral Summer Collection", vendor: 'StyleHub', rating: 4.6, reviews: 245, price: '$59', oldPrice: '$89' },
    { id: 7,  emoji: '👟', name: "Men's Athletic Running Shoes – Ultra Comfort", vendor: 'ShoeMart', rating: 4.8, reviews: 430, price: '$79', oldPrice: '$119', badge: 'Top Pick', badgeColor: 'orange' },
    { id: 8,  emoji: '👜', name: 'Leather Tote Bag – Genuine Cowhide Premium', vendor: 'LuxStyle', rating: 4.9, reviews: 167, price: '$149', oldPrice: '$199' },
    { id: 9,  emoji: '🧢', name: 'Classic Baseball Cap – UV Protection', vendor: 'UrbanWear', rating: 4.5, reviews: 310, price: '$24', oldPrice: '$35', badge: 'Sale', badgeColor: 'red' },
    { id: 10, emoji: '🕶️', name: 'Premium Sunglasses – Polarized UV400', vendor: 'StyleHub', rating: 4.7, reviews: 88, price: '$69', oldPrice: '$95' },
  ],

  // ── Grocery Products ───────────────────────────────────────────────────────
  groceryProducts: [
    { id: 11, emoji: '🥦', name: 'Organic Broccoli Crown – Farm-Direct Picked', vendor: 'FreshMart', rating: 4.9, reviews: 156, price: '$4.99', oldPrice: '$7.99', badge: 'Fresh', badgeColor: 'green' },
    { id: 12, emoji: '🍎', name: 'Gala Apples Bag – Crispy & Sweet Variety', vendor: 'FreshMart', rating: 4.8, reviews: 289, price: '$6.99', oldPrice: '$9.99' },
    { id: 13, emoji: '🥚', name: 'Free Range Eggs – Dozen Organic Certified', vendor: 'FarmFresh', rating: 5.0, reviews: 412, price: '$8.49', oldPrice: '$11.99', badge: 'Organic', badgeColor: 'green' },
    { id: 14, emoji: '🧀', name: 'Aged Cheddar Cheese Block – 12 Month Matured', vendor: 'DairyPlus', rating: 4.7, reviews: 103, price: '$9.99', oldPrice: '$13.99' },
    { id: 15, emoji: '🍞', name: 'Sourdough Bread Loaf – Artisan Stone-Baked', vendor: 'BakeryMart', rating: 4.9, reviews: 78, price: '$5.99', oldPrice: '$8.49' },
  ],

  // ── Vendors ────────────────────────────────────────────────────────────────
  vendors: [
    { id: 1, name: 'TechZone',  emoji: '💻', category: 'Electronics',   rating: 4.8, products: 243, badge: 'Top Rated' },
    { id: 2, name: 'FreshMart', emoji: '🥦', category: 'Grocery',       rating: 4.9, products: 189, badge: 'Best Seller' },
    { id: 3, name: 'StyleHub',  emoji: '👗', category: 'Fashion',       rating: 4.7, products: 512, badge: 'Trending' },
    { id: 4, name: 'HomeNest',  emoji: '🏠', category: 'Home & Garden', rating: 4.6, products: 320, badge: 'Popular' },
    { id: 5, name: 'SportsPro', emoji: '⚽', category: 'Sports',        rating: 4.8, products: 175, badge: 'New' },
    { id: 6, name: 'PetWorld',  emoji: '🐾', category: 'Pets',          rating: 4.9, products: 98,  badge: 'Top Rated' },
  ],

  // ── Cart ───────────────────────────────────────────────────────────────────
  cartCount: 2,
};

const marketproSlice = createSlice({
  name: 'marketpro',
  initialState,
  reducers: {
    setCartCount(state, action) {
      state.cartCount = action.payload;
    },
  },
});

export const { setCartCount } = marketproSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────────
export const selectMPSlides            = (state) => state.marketpro.slides;
export const selectMPSidebarCategories = (state) => state.marketpro.sidebarCategories;
export const selectMPDealFeatures      = (state) => state.marketpro.dealFeatures;
export const selectMPTrendingProducts  = (state) => state.marketpro.trendingProducts;
export const selectMPFashionProducts   = (state) => state.marketpro.fashionProducts;
export const selectMPGroceryProducts   = (state) => state.marketpro.groceryProducts;
export const selectMPVendors           = (state) => state.marketpro.vendors;
export const selectMPCartCount         = (state) => state.marketpro.cartCount;

export default marketproSlice.reducer;
