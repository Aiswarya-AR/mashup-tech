import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectEkomartFeatures, selectEkomartSlides } from '@/store/slices/ekomartSlice';
import './HeroBanner.css';

function HeroBanner() {
  const { t } = useTranslation();
  const slides   = useSelector(selectEkomartSlides);
  const features = useSelector(selectEkomartFeatures);
  const [current, setCurrent] = useState(0);

  return (
    <section className="eko-hero">
      {/* Feature Strip */}
      <div className="eko-features">
        {features.map((f) => (
          <div key={f.id} className="eko-feature">
            <span className="eko-feature__icon">{f.icon}</span>
            <div>
              <strong>{f.title}</strong>
              <p>{f.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Slide */}
      <div className="eko-hero__slide" style={{ background: slides[current].bg }}>
        <div className="eko-container eko-hero__content">
          <div className="eko-hero__text">
            <span className="eko-hero__tag">{slides[current].tag}</span>
            <h1 className="eko-hero__title">{slides[current].title}</h1>
            <p className="eko-hero__desc">{slides[current].desc}</p>
            <a href="/ekomart/shop" className="eko-btn-primary">{t('shop-now')}</a>
          </div>
          <div className="eko-hero__image-placeholder">
            <div className="eko-hero__img-box">🥦🍎🧀🥕</div>
          </div>
        </div>
        <div className="eko-hero__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`eko-dot ${i === current ? 'eko-dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
