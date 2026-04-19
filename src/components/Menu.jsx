import { motion } from 'framer-motion';
import menu1 from '../assets/menu1.jpeg';
import menu2 from '../assets/menu2.jpeg';
import menu3 from '../assets/menu3.jpeg';
import './Menu.css';

const items = [
  {
    img: menu1,
    category: 'حلويات',
    name: 'كيكة العسل',
    desc: 'كيكة إسفنجية بطبقات متعددة مع كريمة ناعمة وصوص كراميل ذهبي يُسكب أمامك — تجربة بصرية وذوقية لا تُنسى.',
    price: '25',
  },
  {
    img: menu2,
    category: 'توقيع دوك',
    name: 'براوني دوك',
    desc: 'براوني شوكولاتة غني بطبقة من الكريمة والبسكويت المحمّص، يُغطّى بصوص شوكولاتة حليب دافئ وكريمة ناعمة.',
    price: '22',
  },
  {
    img: menu3,
    category: 'مميز',
    name: 'كيكة التمر',
    desc: 'كيكة تمر طرية بالداخل محشوّة بكريمة خفيفة، ومغطاة بصوص كراميل لذيذ — مزيج سعودي أصيل بلمسة عصرية.',
    price: '22',
  },
];

const Menu = () => {
  return (
    <section id="menu" className="menu" dir="rtl">
      <div className="menu-head">
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          قائمتنا
        </motion.span>
        <motion.h2
          className="menu-headline"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          مُصنوع بـ<em>عناية واهتمام</em>
        </motion.h2>
      </div>

      <div className="menu-grid">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="menu-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="menu-card-img-wrap">
              <img src={item.img} alt={`دوك ${item.name}`} className="menu-card-img" />
            </div>
            <div className="menu-card-body">
              <span className="menu-card-cat">{item.category}</span>
              <h3 className="menu-card-name">{item.name}</h3>
              <p className="menu-card-desc">{item.desc}</p>
              <div className="menu-card-footer">
                <span className="menu-card-price">{item.price} ريال</span>
                <span className="menu-card-arrow">←</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="menu-cta-row"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <a href="#" className="btn-menu-full">عرض القائمة كاملة</a>
      </motion.div>
    </section>
  );
};

export default Menu;