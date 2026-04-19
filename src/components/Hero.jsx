import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import img1 from '../assets/exterior1.jpeg';
import img2 from '../assets/interior1.jpeg';
import img3 from '../assets/exterior2.jpeg';
import './Hero.css';

const Hero = () => {
  const images = [img1, img2, img3];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 1850);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="hero" className="hero" dir="rtl">
      <div className="hero-media">
        {/* Desktop 3-Image Split */}
        <div className="hero-bg-desktop">
          {images.map((src, idx) => (
            <div className="hero-img-col" key={idx}>
              <img src={src} alt="أجواء مقهى دوك" className="hero-img" />
            </div>
          ))}
        </div>

        {/* Mobile Fading Carousel */}
        <div className="hero-bg-mobile">
          <AnimatePresence>
            <motion.img
              key={activeIndex}
              src={images[activeIndex]}
              alt="أجواء مقهى دوك"
              className="hero-img-mobile"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </AnimatePresence>
        </div>

        <div className="hero-vignette" />
        <div className="hero-grain" />
      </div>

      <div className="hero-body">
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-rule" />
          <span className="eyebrow-text">الرياض — العليا</span>
          <span className="eyebrow-rule" />
        </motion.div>

        <motion.h1
          className="hero-headline"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span style={{ display: 'block' }}>مكان يأسرك</span>
          <em style={{ display: 'block' }}>بجماله</em>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          قهوة متخصصة بأجواء دافئة وتجربة لا تُنسى
          <br />
          كل تفصيلة فيها تحكي قصة
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#menu" className="btn-primary">استعرض القائمة</a>
          <a href="#our-story" className="btn-ghost">قصتنا</a>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="scroll-track">
          <div className="scroll-thumb" />
        </div>
        <span className="scroll-label">تصفّح</span>
      </motion.div>

      <motion.div
        className="hero-hex-deco"
        initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="60,4 116,34 116,106 60,136 4,106 4,34" stroke="rgba(139,90,43,0.25)" strokeWidth="1" />
          <polygon points="60,18 102,42 102,98 60,122 18,98 18,42" stroke="rgba(139,90,43,0.12)" strokeWidth="1" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;