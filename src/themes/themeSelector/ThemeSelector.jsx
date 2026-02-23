import { Link, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './ThemeSelector.css';

function ThemeSelector() {
  const { t } = useTranslation();
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <div>
      {isHome && (
        <div className="theme-selector">
          <div className="selector-hero">
            <h1>🛒 {t('e-commerce-themes')} </h1>
            <p>{t('theme-preview-msg')}</p>
            <div className="theme-cards">
              <Link to="/ekomart" className="theme-card ekomart-card">
                <div className="card-icon">🥦</div>
                <h2>{t('ekomart')}</h2>
                <p>{t('grocery-store-theme')}</p>
                <span className="preview-btn">{t('preview-theme')}</span>
              </Link>
              <Link to="/marketpro" className="theme-card marketpro-card">
                <div className="card-icon">🏪</div>
                <h2>{t('market-pro')}</h2>
                <p>{t('vendor-market-theme')}</p>
                <span className="preview-btn">{t('preview-theme')}</span>
              </Link>
              <Link to="/electro" className="theme-card electro-card">
                <div className="card-icon">⚡</div>
                <h2>{t('electro')}</h2>
                <p>{t('electro-store-theme')}</p>
                <span className="preview-btn">{t('preview-theme')}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
      <Outlet />
    </div>
  );
}

export default ThemeSelector;
