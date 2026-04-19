import { motion } from 'framer-motion';
import insta1 from '../assets/insta1.jpeg';
import insta2 from '../assets/insta2.jpeg';
import insta3 from '../assets/insta3.jpeg';
import insta4 from '../assets/insta4.jpeg';
import './Instagram.css';

const posts = [
  { src: insta1, likes: '1.2k', caption: 'لحظة ذهبية في دوك ✦' },
  { src: insta2, likes: '846',  caption: 'كل كوب قصة بحد ذاتها' },
  { src: insta3, likes: '2.1k', caption: 'توقيعنا المميز' },
  { src: insta4, likes: '932',  caption: 'دوك — مكان يأسرك' },
];

const InstaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Instagram = () => {
  return (
    <section className="insta" dir="rtl">
      <div className="insta-head">
        <motion.div
          className="insta-icon-wrap"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <InstaIcon />
        </motion.div>
        <motion.h2
          className="insta-headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          تابعونا على إنستقرام
        </motion.h2>
        <motion.a
          href="https://instagram.com/dokcafe24"
          className="insta-handle"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          @dokcafe24
        </motion.a>
      </div>

      <div className="insta-grid">
        {posts.map((p, i) => (
          <motion.a
            key={i}
            href="https://instagram.com/dokcafe24"
            className="insta-post"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={p.src} alt={p.caption} className="insta-img" />
            <div className="insta-hover">
              <div className="insta-hover-content">
                <span className="insta-heart">♥</span>
                <span className="insta-likes">{p.likes}</span>
                <p className="insta-caption">{p.caption}</p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        className="insta-cta-row"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <a href="https://instagram.com/dokcafe24" className="btn-ghost insta-follow" target="_blank" rel="noopener noreferrer">
          تابعنا على إنستقرام
        </a>
      </motion.div>
    </section>
  );
};

export default Instagram;