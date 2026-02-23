import { useTranslation } from 'react-i18next';
import './Footer.css';

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mp-footer">
      <div className="mp-container">
        <div className="mp-footer__grid">
          <div className="mp-footer__brand">
            <div className="mp-footer__logo">🏪 {t('market-pro')}</div>
            <p className="mp-footer__desc">{t('footer-msg-theme')}</p>
            <div className="mp-footer__socials">
              {['📘', '🐦', '📸', '▶️'].map((icon, i) => (
                <a key={i} href="#" className="mp-footer__social">{icon}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mp-footer__heading">{t('market-place')}</h4>
            <ul className="mp-footer__list">
              {['About Us', 'Careers', 'Press', 'Blog', 'Investor Relations'].map(item => (
                <li key={item}><a href="#" className="mp-footer__link">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mp-footer__heading">{t('for-sellers')}</h4>
            <ul className="mp-footer__list">
              {['Start Selling', 'Seller Center', 'Vendor Dashboard', 'Success Stories', 'Partner Program'].map(item => (
                <li key={item}><a href="#" className="mp-footer__link">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mp-footer__heading">{t('customer-service')}</h4>
            <ul className="mp-footer__list">
              {['Help Center', 'Track Order', 'Returns & Refunds', 'Contact Us', 'Community Forum'].map(item => (
                <li key={item}><a href="#" className="mp-footer__link">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mp-footer__heading">{t('download-app')}</h4>
            <div className="mp-footer__app-btns">
              <a href="#" className="mp-footer__app-btn">📱 {t('app-store')}</a>
              <a href="#" className="mp-footer__app-btn">🤖 {t('google-play')}</a>
            </div>
            <h4 className="mp-footer__heading" style={{ marginTop: 20 }}>{t('newsletter')}</h4>
            <div className="mp-footer__newsletter">
              <input type="email" placeholder="Your email" className="mp-footer__input" />
              <button className="mp-footer__subscribe">{t('subscribe')}</button>
            </div>
          </div>
        </div>
      </div>
      <div className="mp-footer__bottom">
        <div className="mp-container mp-footer__bottom-inner">
          <span>{t('market-pro-right-msg')}</span>
          <div className="mp-footer__payment">💳 🅿️ 💰 {t('payment-methods')}</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
