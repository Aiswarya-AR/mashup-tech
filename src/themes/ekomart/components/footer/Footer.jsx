import { useTranslation } from 'react-i18next';
import './Footer.css';

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="eko-footer">
      <div className="eko-container">
        <div className="eko-footer__grid">
          <div className="eko-footer__brand">
            <div className="eko-footer__logo">🛒 {t('ekomart')}</div>
            <p className="eko-footer__tagline">{t('footer-tagline')}</p>
          </div>

          <div>
            <h4 className="eko-footer__heading">{t('our-store')}</h4>
            <ul className="eko-footer__links">
              {['Delivery Information', 'Privacy Policy', 'Terms & Conditions', 'Support Center', 'Careers'].map(item => (
                <li key={item}><a href="#" className="eko-footer__link">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eko-footer__heading">{t('shop-categories')}</h4>
            <ul className="eko-footer__links">
              {['Contact Us', 'Information', 'About Us', 'Careers', 'Nest Stories'].map(item => (
                <li key={item}><a href="#" className="eko-footer__link">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eko-footer__heading">{t('footer-heading')}</h4>
            <p className="eko-footer__contact">📍 {t('eko-footer-places')}</p>
            <p className="eko-footer__contact">📞 <a href="tel:+258963158322" className="eko-footer__green-link">{t('eko-contact-number')}</a></p>
            <p className="eko-footer__contact">💬 {t('eko-footer-chat-msg')}</p>
          </div>
        </div>
      </div>

      <div className="eko-footer__bottom">
        <div className="eko-container eko-footer__bottom-inner">
          <span>{t('copy-right')} <a href="#" className="eko-footer__green-link">{t('ekomart')}</a>{t('right-reserved')}</span>
          <span>💳 {t('payment-method-msg')}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
