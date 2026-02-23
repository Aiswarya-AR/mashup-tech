import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectElectroSidebarCategories, selectElectroSlides } from '@/store/slices/electroSlice';
import './HeroBanner.css';

function HeroBanner() {
  const { t } = useTranslation();
  const slides            = useSelector(selectElectroSlides);
  const sidebarCategories = useSelector(selectElectroSidebarCategories);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[current];

  return (
    <section className="el-hero">
      <div className="el-container el-hero__layout">
        {/* Category Sidebar */}
        <div className="el-hero__sidebar">
          <div className="el-hero__sidebar-head">{t('browse-products')}</div>
          {sidebarCategories.map((cat) => (
            <a key={cat.id} href="#" className="el-hero__cat">
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span className="el-hero__cat-arrow">›</span>
            </a>
          ))}
          <div className="el-hero__sidebar-more">
            <a href="#">{t('all-categories')}</a>
          </div>
        </div>

        {/* Main Slide */}
        <div className="el-hero__main" style={{ background: slide.bg }}>
          <div className="el-hero__text">
            <span className="el-hero__badge">{slide.badge}</span>
            <h1 className="el-hero__title">{slide.title}</h1>
            <p className="el-hero__subtitle">{slide.subtitle}</p>
            <div className="el-hero__actions">
              <a href="#" className="el-hero__cta">{slide.cta}</a>
              <a href="#" className="el-hero__cta-secondary">{t('view-all-deals')}</a>
            </div>
          </div>
          <div className="el-hero__product">{slide.emoji}</div>

          <div className="el-hero__nav">
            <button className="el-hero__nav-btn" onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}>‹</button>
            <div className="el-hero__dots">
              {slides.map((_, i) => (
                <button key={i} className={`el-dot ${i === current ? 'el-dot--active' : ''}`} onClick={() => setCurrent(i)} />
              ))}
            </div>
            <button className="el-hero__nav-btn" onClick={() => setCurrent((c) => (c + 1) % slides.length)}>›</button>
          </div>
        </div>

        {/* Side Cards */}
        <div className="el-hero__side">
          <div className="el-hero__side-card el-hero__side-card--1">
            <span className="el-hero__side-label">{t('limited-offer')}</span>
            <h3>{t('gaming-monitors')}</h3>
            <p>{t('hz-and-price')}</p>
            <a href="#">{t('shop-now')}</a>
          </div>
          <div className="el-hero__side-card el-hero__side-card--2">
            <span className="el-hero__side-label">{t('hot-deal')}</span>
            <h3>{t('smart-home')}</h3>
            <p>{t('automate-your-life')}</p>
            <a href="#">{t('explore')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
