import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './ProductSection.css';

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="el-product">
      {product.badge && (
        <span className={`el-product__badge el-product__badge--${product.badgeType || 'blue'}`}>{product.badge}</span>
      )}
      <button
        className={`el-product__wishlist ${wishlisted ? 'el-product__wishlist--active' : ''}`}
        onClick={() => setWishlisted(!wishlisted)}
        aria-label="Add to wishlist"
      >
        {wishlisted ? '❤️' : '♡'}
      </button>

      <a href="#" className="el-product__img-link">
        <div className="el-product__img">{product.emoji}</div>
      </a>

      <div className="el-product__body">
        <p className="el-product__brand">{product.brand}</p>
        <a href="#" className="el-product__name">{product.name}</a>
        <div className="el-product__rating">
          {'★'.repeat(Math.floor(product.rating || 4))}{'☆'.repeat(5 - Math.floor(product.rating || 4))}
          <span>({product.reviews})</span>
        </div>
        {product.specs && (
          <ul className="el-product__specs">
            {product.specs.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
        <div className="el-product__pricing">
          <div>
            <span className="el-product__price">{product.price}</span>
            {product.oldPrice && <span className="el-product__old">{product.oldPrice}</span>}
          </div>
          {product.discount && <span className="el-product__discount">-{product.discount}%</span>}
        </div>
        <div className="el-product__actions">
          <button
            className={`el-product__add ${added ? 'el-product__add--done' : ''}`}
            onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1500); }}
          >
            {added ? '✓ Added!' : '+ Cart'}
          </button>
          <button className="el-product__compare">⚖️</button>
        </div>
      </div>
    </div>
  );
}

function ProductSection({ title, tabs = [], products = [], dark = false }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className={`el-product-section ${dark ? 'el-product-section--dark' : ''}`}>
      <div className="el-container">
        <div className="el-section-head">
          <div className="el-section-head__left">
            <div className="el-section-head__accent" />
            <h2 className="el-section-title">{title}</h2>
          </div>
          <div className="el-tabs">
            {tabs.map((t, i) => (
              <button
                key={i}
                className={`el-tab ${i === activeTab ? 'el-tab--active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {t}
              </button>
            ))}
          </div>
          <a href="#" className="el-see-all">{t('view-all')}</a>
        </div>
        <div className="el-product-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

export default ProductSection;
