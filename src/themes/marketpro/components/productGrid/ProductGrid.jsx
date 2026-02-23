import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './ProductGrid.css';

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="mp-product">
      {product.badge && <span className={`mp-product__badge mp-product__badge--${product.badgeColor || 'orange'}`}>{product.badge}</span>}
      <div className="mp-product__img">{product.emoji}</div>
      <div className="mp-product__body">
        <p className="mp-product__vendor">{product.vendor}</p>
        <a href="#" className="mp-product__name">{product.name}</a>
        <div className="mp-product__rating">
          {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          <span>({product.reviews})</span>
        </div>
        <div className="mp-product__price-row">
          <span className="mp-product__price">{product.price}</span>
          {product.oldPrice && <span className="mp-product__old">{product.oldPrice}</span>}
        </div>
        <button className={`mp-product__add ${added ? 'mp-product__add--done' : ''}`} onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1500); }}>
          {added ? '✓ Added!' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}

function ProductGrid({ title, tabs, products }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  return (
    <section className="mp-product-section">
      <div className="mp-container">
        <div className="mp-section-head">
          <h2 className="mp-section-title">{title}</h2>
          <div className="mp-tabs">
            {tabs.map((t, i) => (
              <button key={i} className={`mp-tab ${i === activeTab ? 'mp-tab--active' : ''}`} onClick={() => setActiveTab(i)}>{t}</button>
            ))}
          </div>
          <a href="#" className="mp-see-all">{t('see-all')}</a>
        </div>
        <div className="mp-product-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
