import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '/marketpro' },
  { label: 'Shop', href: '/marketpro/shop' },
  { label: 'Vendors', href: '/marketpro/vendors' },
  { label: 'Deals', href: '/marketpro/deals' },
  { label: 'Blog', href: '/marketpro/blog' },
  { label: 'Contact', href: '/marketpro/contact' },
];

const CATEGORIES = ['Electronics', 'Fashion', 'Grocery', 'Home & Garden', 'Sports', 'Toys'];

function Header({ cartCount = 2 }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="mp-header">
      {/* Top Bar */}
      <div className="mp-topbar">
        <div className="mp-container mp-topbar__inner">
          <div className="mp-topbar__left">
            <span>📍 {t('deliver-to')} <strong>{t('deliver-place')}</strong></span>
            <span className="mp-topbar__sep">|</span>
            <span>{t('free-shipping')}</span>
          </div>
          <div className="mp-topbar__right">
            <a href="#" className="mp-topbar__link">{t('track-ove')}</a>
            <a href="#" className="mp-topbar__link">{t('become-seller')}</a>
            <a href="#" className="mp-topbar__link">{t('help')}</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mp-header__main">
        <div className="mp-container mp-header__row">
          <Link to="/marketpro" className="mp-logo">
            <span className="mp-logo__icon">🏪</span>
            <span className="mp-logo__text">{t('market-pro')}</span>
          </Link>

          <div className="mp-search">
            <select
              className="mp-search__category"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option>{t('all-categories-only')}</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <input
              type="text"
              className="mp-search__input"
              placeholder="Search for products, brands and more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="mp-search__btn">🔍 {t('search')}</button>
          </div>

          <div className="mp-header__actions">
            <Link to="/marketpro/account" className="mp-action">
              <span className="mp-action__icon">👤</span>
              <div>
                <small>{t('hello-sign-in')}</small>
                <strong>Account</strong>
              </div>
            </Link>
            <Link to="/marketpro/wishlist" className="mp-action">
              <span className="mp-action__icon">♡</span>
              <div>
                <small>{t('Saved')}</small>
                <strong>{t('wishlist')}</strong>
              </div>
            </Link>
            <Link to="/marketpro/cart" className="mp-action mp-cart">
              <span className="mp-action__icon">🛒</span>
              <div>
                <small>{t('items')}: {cartCount}</small>
                <strong>{t('my-cart')}</strong>
              </div>
              {cartCount > 0 && <span className="mp-cart__badge">{cartCount}</span>}
            </Link>
          </div>
          <button className="mp-header__mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </div>

      {/* Nav */}
      <nav className={`mp-nav ${menuOpen ? 'mp-nav--open' : ''}`}>
        <div className="mp-container mp-nav__inner">
          <div className="mp-nav__all-cats">
            <span>☰</span> {t('all-categories-only')}
          </div>
          <ul className="mp-nav__list">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <Link to={link.href} className="mp-nav__link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mp-nav__promo">
            🔥 <a href="#" className="mp-nav__promo-link">F{t('market-pro-flash-sale-off')}</a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
