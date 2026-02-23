import { useSelector } from 'react-redux';
import { selectElectroAudio, selectElectroCartCount, selectElectroLaptops, selectElectroPhones, selectElectroPromoItems } from '@/store/slices/electroSlice';
import { useTranslation } from 'react-i18next';
import Header from '../../components/header/Header';
import HeroBanner from '../../components/heroBanner/HeroBanner';
import ProductSection from '../../components/productSection/ProductSection';
import Footer from '../../components/footer/Footer';
import './ElectroHome.css';
import CountdownTimer from '../../components/countDownTimer/CountDownTimer';

const SALE_END_DATE = '2026-02-30T23:59';

function PromoStrip() {
  const promoItems = useSelector(selectElectroPromoItems);

  return (
    <div className="el-promo-strip">
      <div className="el-container el-promo-strip__inner">
        {promoItems.map((item) => (
          <div key={item.id} className="el-promo-item">
            <span>{item.icon}</span>
            <div>
              <strong>{item.text}</strong>
              <p>{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DealBanner() {
  const { t } = useTranslation();
  return (
    <div className="el-deal-banner">
      <div className="el-container el-deal-banner__inner">
        <div className="el-deal-banner__text">
          <span className="el-deal-banner__tag">⚡ {t('flash-sale')}</span>
          <h2>{t('todays-off')}</h2>
          <p>{t('offer-period')}</p>
        </div>
        {/* <div className="el-deal-banner__countdown">
          <div className="el-countdown-box"><span>04</span><small>{t('hours')}</small></div>
          <span className="el-countdown-sep">:</span>
          <div className="el-countdown-box"><span>23</span><small>{t('min')}</small></div>
          <span className="el-countdown-sep">:</span>
          <div className="el-countdown-box"><span>45</span><small>{t('sec')}</small></div>
        </div> */}
               <CountdownTimer
          targetDate={SALE_END_DATE}
          labels={{ hours: 'Hours', minutes: 'Mins', seconds: 'Secs' }}
          expiredText="Sale Ended"
        />
        <a href="#" className="el-deal-banner__cta">{t('shop-all-deals')}</a>
      </div>
    </div>
  );
}

export default function ElectroHome() {
  const cartCount = useSelector(selectElectroCartCount);
  const phones    = useSelector(selectElectroPhones);
  const laptops   = useSelector(selectElectroLaptops);
  const audio     = useSelector(selectElectroAudio);

  return (
    <div className="el-page">
      <Header cartCount={cartCount} />
      <HeroBanner />
      <PromoStrip />
      <ProductSection
        title="📱 Featured Smartphones"
        tabs={['All', 'Apple', 'Samsung', 'Google', 'OnePlus']}
        products={phones}
      />
      <DealBanner />
      <ProductSection
        title="💻 Top Laptops"
        tabs={['All', 'Apple', 'Gaming', 'Business', 'Budget']}
        products={laptops}
        dark={true}
      />
      <ProductSection
        title="🎧 Best Audio Gear"
        tabs={['All', 'Headphones', 'Earbuds', 'Speakers', 'Studio']}
        products={audio}
      />
      <Footer />
    </div>
  );
}
