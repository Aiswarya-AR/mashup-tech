import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectEkomartCategories } from '@/store/slices/ekomartSlice';
import './FeaturedCategories.css';

function FeaturedCategories() {
  const categories = useSelector(selectEkomartCategories);
  const { t } = useTranslation();
  return (
    <section className="eko-categories">
      <div className="eko-container">
        <h2 className="eko-section-title">{t('featured-categories')}</h2>
        <div className="eko-categories__grid">
          {categories.map((cat) => (
            <a key={cat.id} href="#" className="eko-category-card">
              <div className="eko-category-card__icon">{cat.emoji}</div>
              <span className="eko-category-card__label">{cat.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCategories;
