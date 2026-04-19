import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import latte1 from '../assets/latte.jpeg';
import latte2 from '../assets/latte2.jpeg';
import latte3 from '../assets/latte3.jpeg';
import './SpecialtyLatte.css';

const SpecialtyLatte = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const features = [
    'حبوب قهوة مختارة بعناية من مصادرها',
    'إعداد يدوي بأعلى معايير الجودة',
    'تجربة قهوة متخصصة لا مثيل لها',
  ];
  const images = [latte1, latte2, latte3];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="latte" ref={ref} dir="rtl">
      <div className="latte-bg">
        <motion.div className="latte-bg-desktop" style={{ y: yImg }}>
          {images.map((src, idx) => (
            <div className="latte-img-col" key={idx}>
              <img src={src} alt="قهوة دوك المميزة" className="latte-img" />
            </div>
          ))}
        </motion.div>

        <motion.div className="latte-bg-mobile" style={{ y: yImg }}>
          <AnimatePresence>
            <motion.img
              key={activeIndex}
              src={images[activeIndex]}
              alt="قهوة دوك المميزة"
              className="latte-img-mobile"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </AnimatePresence>
        </motion.div>

        <div className="latte-overlay" />
      </div>

      <div className="latte-inner">
        <motion.div
          className="latte-panel"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">قهوتنا المميزة</span>
          <h2 className="latte-headline">
            <em>قهوة دوك</em><br />الاستثنائية
          </h2>

          <p className="latte-desc">
            في دوك، القهوة فن قبل أن تكون مشروباً. نختار حبوبنا بشغف، ونُعدّها بدقة، لنقدّم لك كوباً يحمل في كل رشفة عالماً من النكهات.
          </p>

          <ul className="latte-features" style={{ alignItems: 'center' }}>
            {features.map((f, i) => (
              <motion.li
                key={i}
                className="latte-feature"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              >
                <span className="feature-dot" />
                {f}
              </motion.li>
            ))}
          </ul>

          <a href="#contact" className="btn-primary latte-btn">اطلب الآن</a>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialtyLatte;