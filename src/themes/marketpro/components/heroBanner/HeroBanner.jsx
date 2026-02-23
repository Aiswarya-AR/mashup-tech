import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectMPSidebarCategories, selectMPSlides } from '@/store/slices/marketproSlice';
import './HeroBanner.css';

function HeroBanner() {
  const { t } = useTranslation();
  const slides            = useSelector(selectMPSlides);
  const sidebarCategories = useSelector(selectMPSidebarCategories);
  const [current, setCurrent] = useState(0);

  return (
    <section className="mp-hero">
      <div className="mp-container mp-hero__layout">
        {/* Sidebar Categories */}
        <div className="mp-hero__sidebar">
          <div className="mp-hero__sidebar-title">{t('shop-by-category')}</div>
          {sidebarCategories.map((cat) => (
            <a key={cat.id} href="#" className="mp-hero__cat-item">
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span className="mp-hero__cat-arrow">›</span>
            </a>
          ))}
        </div>

        {/* Main Slide */}
        <div className="mp-hero__main" style={{ background: slides[current].bg }}>
          <div className="mp-hero__content">
            <span className="mp-hero__badge">{slides[current].badge}</span>
            <h1 className="mp-hero__title">{slides[current].title}</h1>
            <p className="mp-hero__subtitle">{slides[current].subtitle}</p>
            <a href="#" className="mp-hero__cta">{slides[current].cta} →</a>
          </div>
          <div className="mp-hero__emoji">{slides[current].emoji}</div>

          <div className="mp-hero__dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`mp-dot ${i === current ? 'mp-dot--active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </div>

        {/* Side Banners */}
        <div className="mp-hero__side-banners">
          <div className="mp-side-banner mp-side-banner--1">
            <span className="mp-side-banner__tag">{t('hot-deals')}</span>
            <h3>{t('grocery-essentials')}</h3>
            <p>{t('fresh-organic')}</p>
            <a href="#">{t('shop-now')}</a>
          </div>
          <div className="mp-side-banner mp-side-banner--2">
            <span className="mp-side-banner__tag">{t('new')}</span>
            <h3>{t('home-decor')}</h3>
            <p>{t('transform-space')}</p>
            <a href="#">{t('shop-now')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
