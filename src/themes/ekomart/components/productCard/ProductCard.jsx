import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './ProductCard.css';

function ProductCard({ product, variant = 'default' }) {
  const { t } = useTranslation();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className={`eko-product-card eko-product-card--${variant}`}>
      {product.discount && (
        <span className="eko-product-card__badge eko-product-card__badge--green">
          {product.discount}% Off
        </span>
      )}
      {product.onSale && !product.discount && (
        <span className="eko-product-card__badge eko-product-card__badge--red">{t('on-sale')}</span>
      )}

      <a href="#" className="eko-product-card__img-wrap">
        <div className="eko-product-card__img-placeholder">{product.emoji || '🛒'}</div>
      </a>

      <div className="eko-product-card__body">
        <a href="#" className="eko-product-card__name">{product.name}</a>
        <p className="eko-product-card__weight">{product.weight}</p>
        <div className="eko-product-card__pricing">
          {product.oldPrice && <span className="eko-product-card__old-price">{product.oldPrice}</span>}
          <span className="eko-product-card__price">{product.price}</span>
        </div>
        <button
          className={`eko-product-card__add-btn ${added ? 'eko-product-card__add-btn--added' : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Added!' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
