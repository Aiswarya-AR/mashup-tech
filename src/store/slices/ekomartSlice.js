import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // ── Hero Slides ────────────────────────────────────────────────────────────
  slides: [
    {
      id: 1,
      tag: 'Get up to 30% off on your first $150 purchase',
      title: "Don't Miss Our Amazing Grocery Deals",
      desc: "We have prepared special discounts for you on grocery products. Don't miss these opportunities...",
      bg: '#f0fdf4',
    },
    {
      id: 2,
      tag: 'Get up to 10% off on your first $250 purchase',
      title: 'Check Out Our Incredible Deals Today',
      desc: "We have prepared special discounts for you on grocery products. Don't miss these opportunities...",
      bg: '#eff6ff',
    },
  ],

  // ── Feature Strip ──────────────────────────────────────────────────────────
  features: [
    { id: 1, icon: '💳', title: 'Installments Without Card', sub: 'Easy Payment Option' },
    { id: 2, icon: '📦', title: 'Track Your Order Online', sub: 'Order Location Check' },
    { id: 3, icon: '😊', title: '100% Happy Customers', sub: 'Happy Customer Feedbacks' },
    { id: 4, icon: '🚚', title: 'Free Delivery From $70', sub: 'Home Delivery Available' },
  ],

  // ── Categories ─────────────────────────────────────────────────────────────
  categories: [
    { id: 1, emoji: '🥦', label: 'Organic Vegetables' },
    { id: 2, emoji: '🍎', label: 'Fresh Fruits' },
    { id: 3, emoji: '🥩', label: 'Meat & Seafood' },
    { id: 4, emoji: '🥛', label: 'Dairy & Eggs' },
    { id: 5, emoji: '🍞', label: 'Bakery' },
    { id: 6, emoji: '🧴', label: 'Healthcare' },
    { id: 7, emoji: '🍪', label: 'Biscuits & Snacks' },
    { id: 8, emoji: '🧊', label: 'Frozen Foods' },
    { id: 9, emoji: '🌾', label: 'Grocery & Staples' },
    { id: 10, emoji: '🛒', label: 'Other Items' },
  ],

  // ── Popular Products ───────────────────────────────────────────────────────
  popularProducts: [
    { id: 1, emoji: '🥩', name: 'Premium Organic Beef Steak – Grass Fed', weight: '500g Pack', oldPrice: '$63.00', price: '$36.00', discount: 25 },
    { id: 2, emoji: '🍎', name: 'Fresh Organic Apple Basket – Mixed Variety', weight: '1kg Pack', oldPrice: '$50.00', price: '$36.00', discount: 25 },
    { id: 3, emoji: '🥦', name: 'Organic Broccoli – Farm Fresh Daily', weight: '500g Pack', oldPrice: '$19.00', price: '$12.00', discount: 25 },
    { id: 4, emoji: '🧀', name: 'Artisan Cheddar Cheese Block – Aged 12 Months', weight: '250g Pack', oldPrice: '$90.00', price: '$36.00', discount: 25 },
    { id: 5, emoji: '🥕', name: 'Baby Carrots – Organic & Peeled Ready', weight: '400g Pack', oldPrice: '$15.00', price: '$9.00', discount: 25 },
    { id: 6, emoji: '🍓', name: 'Strawberry Jam – Handcrafted No Preservatives', weight: '300g Jar', oldPrice: '$22.00', price: '$15.00', discount: 25 },
    { id: 7, emoji: '🫙', name: 'Greek Yogurt – Full Fat Probiotic Blend', weight: '500g Tub', oldPrice: '$18.00', price: '$13.00', discount: 25 },
    { id: 8, emoji: '🥬', name: 'Baby Spinach Leaves – Triple Washed Ready', weight: '200g Bag', oldPrice: '$12.00', price: '$8.00', discount: 25 },
  ],

  // ── Sale Products ──────────────────────────────────────────────────────────
  saleProducts: [
    { id: 9,  emoji: '🍦', name: 'Vanilla Ice Cream – Premium Family Pack', weight: '1L Tub', oldPrice: '$50.00', price: '$36.00', onSale: true },
    { id: 10, emoji: '🥗', name: 'Mixed Salad Kit – Ready To Eat With Dressing', weight: '350g Pack', oldPrice: '$19.00', price: '$13.00', onSale: true },
    { id: 11, emoji: '🍝', name: 'Pasta Variety Box – 6 Types Artisan Made', weight: '2kg Box', oldPrice: '$90.00', price: '$60.00', onSale: true },
    { id: 12, emoji: '🥑', name: 'Ripe Hass Avocados – Ready To Eat', weight: '4 Pack', oldPrice: '$30.00', price: '$22.00', onSale: true },
  ],

  // ── Blog Posts ─────────────────────────────────────────────────────────────
  blogPosts: [
    { id: 1, emoji: '🌿', date: '15 Sep, 2023', category: 'Organic Living', title: 'How to Choose the Freshest Produce at Your Local Market', href: '#' },
    { id: 2, emoji: '🍳', date: '10 Sep, 2023', category: 'Cooking Tips', title: 'Quick & Healthy Breakfast Recipes Under 10 Minutes', href: '#' },
    { id: 3, emoji: '🛒', date: '05 Sep, 2023', category: 'Shopping Guide', title: 'Smart Grocery Shopping: Save Money Without Sacrificing Quality', href: '#' },
  ],

  // ── Cart & Wishlist Counts ─────────────────────────────────────────────────
  cartCount: 3,
  wishlistCount: 2,
};

const ekomartSlice = createSlice({
  name: 'ekomart',
  initialState,
  reducers: {
    setCartCount(state, action) {
      state.cartCount = action.payload;
    },
    setWishlistCount(state, action) {
      state.wishlistCount = action.payload;
    },
  },
});

export const { setCartCount, setWishlistCount } = ekomartSlice.actions;

// ── Selectors ──────────────────────────────────────────────────────────────────
export const selectEkomartSlides         = (state) => state.ekomart.slides;
export const selectEkomartFeatures       = (state) => state.ekomart.features;
export const selectEkomartCategories     = (state) => state.ekomart.categories;
export const selectEkomartPopularProducts= (state) => state.ekomart.popularProducts;
export const selectEkomartSaleProducts   = (state) => state.ekomart.saleProducts;
export const selectEkomartBlogPosts      = (state) => state.ekomart.blogPosts;
export const selectEkomartCartCount      = (state) => state.ekomart.cartCount;
export const selectEkomartWishlistCount  = (state) => state.ekomart.wishlistCount;

export default ekomartSlice.reducer;
