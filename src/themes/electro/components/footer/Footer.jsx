import { useTranslation } from 'react-i18next';
import './Footer.css';

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="el-footer">
      <div className="el-footer__upper">
        <div className="el-container">
          <div className="el-footer__newsletter">
            <div>
              <h3>📬 {t('electro-alerts')}</h3>
              <p>{t('electro-deals')}</p>
            </div>
            <div className="el-footer__newsletter-form">
              <input type="email" placeholder="Enter your email" className="el-footer__email-input" />
              <button className="el-footer__subscribe">{t('subscribe')}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="el-footer__main">
        <div className="el-container">
          <div className="el-footer__grid">
            <div className="el-footer__brand">
              <div className="el-footer__logo">⚡ {t('electro-1')}</div>
              <p>{t('electro-advt-msg')}</p>
              <div className="el-footer__socials">
                {['📘 Facebook', '🐦 Twitter', '📸 Instagram', '▶️ YouTube'].map((s, i) => (
                  <a key={i} href="#" className="el-footer__social">{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="el-footer__heading">{t('products')}</h4>
              <ul className="el-footer__list">
                {['Smartphones', 'Laptops & PCs', 'TVs & Displays', 'Audio', 'Cameras', 'Wearables', 'Gaming', 'Accessories'].map(i => (
                  <li key={i}><a href="#" className="el-footer__link">{i}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="el-footer__heading">{t('support')}</h4>
              <ul className="el-footer__list">
                {['Help Center', 'Contact Us', 'Warranty', 'Return Policy', 'Track Order', 'Store Locator', 'FAQs'].map(i => (
                  <li key={i}><a href="#" className="el-footer__link">{i}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="el-footer__heading">{t('company')}</h4>
              <ul className="el-footer__list">
                {['About Electro', 'Careers', 'Press', 'Blog', 'Affiliate Program', 'Corporate Sales'].map(i => (
                  <li key={i}><a href="#" className="el-footer__link">{i}</a></li>
                ))}
              </ul>
              <h4 className="el-footer__heading" style={{ marginTop: 20 }}>{t('contact')}</h4>
              <p className="el-footer__contact">📞 {t('electro-contact-number')}</p>
              <p className="el-footer__contact">✉️ {t('electro-mail-id')}</p>
              <p className="el-footer__contact">📍 {t('electro-places')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="el-footer__bottom">
        <div className="el-container el-footer__bottom-inner">
          <span>{t('electro-copy-right-msg')}</span>
          <div className="el-footer__payment-icons">
            💳 {t('electro-payment-methods')}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
