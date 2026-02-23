import  { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '/ekomart' },
  { label: 'About', href: '/ekomart/about' },
  { label: 'Shop', href: '/ekomart/shop' },
  { label: 'Vendors', href: '/ekomart/vendors' },
  { label: 'Blog', href: '/ekomart/blog' },
  { label: 'Contact', href: '/ekomart/contact' },
];

function Header({ cartCount = 3, wishlistCount = 0 }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="eko-header">
      {/* Main Header Row */}
      <div className="eko-container eko-header__row">
        <Link to="/ekomart" className="eko-header__logo">
          <span className="eko-logo-text">🛒 {t('ekomart')}</span>
        </Link>

        <div className="eko-header__category-btn">
          <span>☰</span>{t('categories')}
        </div>

        <div className="eko-header__search">
          <input
            type="text"
            className="eko-header__search-input"
            placeholder="Search for products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="eko-header__search-btn">{t('search')}</button>
        </div>

        <div className="eko-header__actions">
          <Link to="/ekomart/account" className="eko-header__action-link">
            👤 {t('account')}
          </Link>
          <Link to="/ekomart/wishlist" className="eko-header__action-link">
            ♡ {t('wishlist')}
            {wishlistCount > 0 && <span className="eko-badge">{wishlistCount}</span>}
          </Link>
          <Link to="/ekomart/cart" className="eko-header__action-link">
            🛒 {t('cart')}
            {cartCount > 0 && <span className="eko-badge">{cartCount}</span>}
          </Link>
        </div>

        <button
          className="eko-header__mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Nav Bar */}
      <nav className={`eko-navbar ${menuOpen ? 'eko-navbar--open' : ''}`}>
        <div className="eko-container eko-navbar__inner">
          <ul className="eko-navbar__list">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <Link to={link.href} className="eko-navbar__link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="eko-navbar__delivery">
            {t('delivery')}: <a href="#" className="eko-navbar__delivery-link">{t('eko-delivery-address')}</a>
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Header;
