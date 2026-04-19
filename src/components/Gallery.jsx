import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import interior1 from '../assets/interior1.jpeg';
import exterior1 from '../assets/exterior1.jpeg';
import exterior2 from '../assets/exterior2.jpeg';
import exterior3 from '../assets/exterior3.jpeg';
import insta1 from '../assets/insta1.jpeg';
import insta2 from '../assets/insta2.jpeg';
import latte from '../assets/latte.jpeg';
import menu1 from '../assets/menu1.jpeg';
import menu2 from '../assets/menu2.jpeg';
import './Gallery.css';

const photos = [
  { src: exterior1, alt: 'واجهة مقهى دوك', span: 'wide' },
  { src: interior1, alt: 'داخل مقهى دوك — إضاءة دافئة', span: 'tall' },
  { src: latte, alt: 'قهوة دوك المميزة', span: 'small' },
  { src: insta1, alt: 'أجواء دوك', span: 'small' },
  { src: exterior2, alt: 'مقهى دوك من الخارج', span: 'small' },
  { src: menu1, alt: 'حلويات دوك', span: 'small' },
  { src: exterior3, alt: 'لافتة دوك', span: 'small' },
  { src: insta2, alt: 'جلسات دوك', span: 'wide' },
  { src: menu2, alt: 'مشروبات دوك', span: 'small' },
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    if (currentIndex < photos.length - 1) setCurrentIndex(currentIndex + 1);
  };
  const prevImage = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <section id="gallery" className="gallery" dir="rtl">
      <div className="gallery-head">
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          المعرض
        </motion.span>
        <motion.h2
          className="gallery-headline"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          داخل<br /><em>دوك كافيه</em>
        </motion.h2>
      </div>

      {/* Desktop Grid */}
      <div className="gallery-mosaic">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            className={`gallery-tile tile-${p.span}`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={p.src} alt={p.alt} className="gallery-img" />
            <div className="gallery-tile-overlay">
              <span className="gallery-plus">+</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="gallery-carousel">
        <div className="carousel-container">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt}
              className="carousel-img"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>

          {currentIndex > 0 && (
            <button className="carousel-btn left" onClick={prevImage} aria-label="الصورة السابقة">&#10094;</button>
          )}
          {currentIndex < photos.length - 1 && (
            <button className="carousel-btn right" onClick={nextImage} aria-label="الصورة التالية">&#10095;</button>
          )}
        </div>
        <div className="carousel-dots">
          {photos.map((_, i) => (
            <span key={i} className={`dot ${i === currentIndex ? 'active' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;