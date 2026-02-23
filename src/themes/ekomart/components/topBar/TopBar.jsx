import { useTranslation } from 'react-i18next';
import './TopBar.css';

function TopBar() {
  const { t } = useTranslation();
  return (
    <div className="eko-topbar">
      <div className="eko-container eko-topbar__inner">
        <span className="eko-topbar__promo">
          {t('free-delivery')} &amp; {t('discount-msg')}
        </span>
        <span className="eko-topbar__contact">
          {t('eko-help-msg')} {' '}
          <a href="tel:+258326821485" className="eko-topbar__link">{t('eko-contact-number')}</a>
        </span>
      </div>
    </div>
  );
}

export default TopBar;
