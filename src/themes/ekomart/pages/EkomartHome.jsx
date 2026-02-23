import { useSelector } from 'react-redux';
import { selectEkomartCartCount, selectEkomartPopularProducts, selectEkomartSaleProducts, selectEkomartWishlistCount } from '@/store/slices/ekomartSlice';
import BlogSection from '../components/blogSection/BlogSection';
import FeaturedCategories from '../components/featuredCategories/FeaturedCategories';
import Footer from '../components/footer/Footer';
import Header from '../components/header/Header';
import HeroBanner from '../components/heroBanners/HeroBanner';
import ProductSection from '../components/productSection/ProductSection';
import TopBar from '../components/topBar/TopBar';

export default function EkomartHome() {
  const popularProducts  = useSelector(selectEkomartPopularProducts);
  const saleProducts     = useSelector(selectEkomartSaleProducts);
  const cartCount        = useSelector(selectEkomartCartCount);
  const wishlistCount    = useSelector(selectEkomartWishlistCount);
  return (
    <div>
      <TopBar />
      <Header cartCount={cartCount} wishlistCount={wishlistCount} />
      <HeroBanner />
      <FeaturedCategories />
      <ProductSection
        title="Popular Products"
        tabs={['All', 'Frozen Foods', 'Diet Foods', 'Healthy Foods', 'Vitamin Items']}
        products={popularProducts}
      />
      <ProductSection
        title="Don't Miss This Week's Sales"
        tabs={['All', 'Baking Material', 'Milks & Dairies', 'Vegetables']}
        products={saleProducts}
      />
      <BlogSection />
      <Footer />
    </div>
  );
}
