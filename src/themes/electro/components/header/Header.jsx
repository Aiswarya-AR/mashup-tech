import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '/electro' },
  { label: 'Products', href: '/electro/products' },
  { label: 'Deals', href: '/electro/deals' },
  { label: 'New Arrivals', href: '/electro/new' },
  { label: 'Support', href: '/electro/support' },
];

function Header({ cartCount = 4 }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="el-header">
      {/* Top strip */}
      <div className="el-topstrip">
        <div className="el-container el-topstrip__inner">
          <span>⚡ {t('offer-day')} <strong>{t('offer')}</strong>{t('limited-time')}</span>
          <div className="el-topstrip__links">
            <a href="#">{t('store-locator')}</a>
            <a href="#">{t('track-order')}</a>
            <a href="#">{t('compare')}</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="el-header__main">
        <div className="el-container el-header__row">
          <Link to="/electro" className="el-logo">
            <span className="el-logo__bolt">⚡</span>
            <span className="el-logo__text">{t('electro-1')}</span>
          </Link>

          <div className="el-search">
            <input
              type="text"
              className="el-search__input"
              placeholder="Search phones, laptops, TVs and more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="el-search__btn">🔍</button>
          </div>

          <div className="el-header__actions">
            <Link to="/electro/compare" className="el-action">
              <span>⚖️</span>
              <span> {t('compare')}</span>
            </Link>
            <Link to="/electro/wishlist" className="el-action">
              <span>♡</span>
              <span>{t('wishlist')}</span>
            </Link>
            <Link to="/electro/account" className="el-action">
              <span>👤</span>
              <span>Account</span>
            </Link>
            <Link to="/electro/cart" className="el-cart">
              <div className="el-cart__icon">🛒</div>
              <div>
                <div className="el-cart__label">{cartCount} {t('items')}</div>
                <div className="el-cart__total">{t('item-price')}</div>
              </div>
              {cartCount > 0 && <span className="el-cart__badge">{cartCount}</span>}
            </Link>
          </div>
          <button className="el-header__toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </div>

      {/* Nav */}
      <nav className={`el-nav ${menuOpen ? 'el-nav--open' : ''}`}>
        <div className="el-container el-nav__inner">
          <div className="el-nav__category-trigger">
            ☰ {t('browse-categories')}
          </div>
          <ul className="el-nav__list">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <Link to={link.href} className="el-nav__link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="el-nav__phone">
            📞 <a href="tel:18005551234" className="el-nav__phone-link">{t('electro-contact-number')}</a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
