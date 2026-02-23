
import { useSelector } from 'react-redux';
import { selectMPCartCount, selectMPDealFeatures, selectMPFashionProducts, selectMPGroceryProducts, selectMPTrendingProducts } from '@/store/slices/marketproSlice';
import Header from '../../components/header/Header';
import HeroBanner from '../../components/heroBanner/HeroBanner';
import ProductGrid from '../../components/productGrid/ProductGrid';
import VendorSection from '../../components/vendorSection/VendorSection';
import Footer from '../../components/footer/Footer';
import './MarketProHome.css';

function DealBanner() {
  const dealFeatures = useSelector(selectMPDealFeatures);

  return (
    <div className="mp-deal-banner">
      <div className="mp-container mp-deal-banner__inner">
        {dealFeatures.map((f) => (
          <div key={f.id} className="mp-deal-feature">
            <span>{f.icon}</span>
            <div>
              <strong>{f.title}</strong>
              <p>{f.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MarketProHome() {
  const cartCount = useSelector(selectMPCartCount);
  const trendingProducts = useSelector(selectMPTrendingProducts);
  const fashionProducts = useSelector(selectMPFashionProducts);
  const groceryProducts = useSelector(selectMPGroceryProducts);

  return (
    <div className="mp-page">
      <Header cartCount={cartCount} />
      <HeroBanner />
      <DealBanner />
      <ProductGrid
        title="🔥 Trending Electronics"
        tabs={['All', 'Laptops', 'Phones', 'Wearables', 'Audio']}
        products={trendingProducts}
      />
      <ProductGrid
        title="👗 Fashion Picks"
        tabs={['All', "Women's", "Men's", 'Accessories', 'Shoes']}
        products={fashionProducts}
      />
      <VendorSection />
      <ProductGrid
        title="🥦 Fresh Grocery"
        tabs={['All', 'Vegetables', 'Fruits', 'Dairy', 'Bakery']}
        products={groceryProducts}
      />
      <Footer />
    </div>
  );
}
