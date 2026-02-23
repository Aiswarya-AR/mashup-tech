import { useState } from 'react';
import ProductCard from '../productCard/ProductCard';
import './ProductSection.css';

function ProductSection({ title, tabs = [], products = [] }) {
  const [activeTab, setActiveTab] = useState(0);

  // In a real app, filter by tab; here we show all products
  return (
    <section className="eko-product-section">
      <div className="eko-container">
        <div className="eko-section-header">
          <h2 className="eko-section-title">{title}</h2>
          {tabs.length > 0 && (
            <div className="eko-tabs">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  className={`eko-tab-btn ${i === activeTab ? 'eko-tab-btn--active' : ''}`}
                  onClick={() => setActiveTab(i)}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="eko-products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductSection;
