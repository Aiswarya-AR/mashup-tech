import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectEkomartBlogPosts } from '@/store/slices/ekomartSlice';
import './BlogSection.css';

function BlogSection() {
  const posts = useSelector(selectEkomartBlogPosts);
  const { t } = useTranslation();
  return (
    <section className="eko-blog">
      <div className="eko-container">
        <h2 className="eko-section-title">{t('eko-section-title')}</h2>
        <div className="eko-blog__grid">
          {posts.map((post) => (
            <div key={post.id} className="eko-blog-card">
              <div className="eko-blog-card__image">{post.emoji}</div>
              <div className="eko-blog-card__body">
                <div className="eko-blog-card__meta">
                  <span>{post.date}</span>
                  <span className="eko-blog-card__category">{post.category}</span>
                </div>
                <a href={post.href} className="eko-blog-card__title">{post.title}</a>
                <a href={post.href} className="eko-blog-card__read-more">{t('read-details')}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
