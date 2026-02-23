import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectMPVendors } from '@/store/slices/marketproSlice';
import './VendorSection.css';

function VendorSection() {
  const { t } = useTranslation();
  const vendors = useSelector(selectMPVendors);

  return (
    <section className="mp-vendors">
      <div className="mp-container">
        <div className="mp-vendors__head">
          <h2 className="mp-section-title">{t('top-vendors')}</h2>
          <a href="#" className="mp-see-all">{t('browse-all-vendors')}</a>
        </div>
        <div className="mp-vendors__grid">
          {vendors.map((v) => (
            <a key={v.id} href="#" className="mp-vendor-card">
              <div className="mp-vendor-card__badge">{v.badge}</div>
              <div className="mp-vendor-card__icon">{v.emoji}</div>
              <h3 className="mp-vendor-card__name">{v.name}</h3>
              <p className="mp-vendor-card__cat">{v.category}</p>
              <div className="mp-vendor-card__stats">
                <span>★ {v.rating}</span>
                <span>{v.products} Products</span>
              </div>
              <div className="mp-vendor-card__visit">{t('visit-store')}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VendorSection;
