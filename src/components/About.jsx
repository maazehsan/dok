import { motion } from 'framer-motion';
import aboutImg from '../assets/interior1.jpeg';
import './About.css';

const About = () => {
  return (
    <section id="our-story" className="about" dir="rtl">
      <div className="about-inner">
        {/* Right: image (visually left on LTR, right in RTL) */}
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-img-frame">
            <img src={aboutImg} alt="داخل مقهى دوك — إضاءة دافئة وأجواء مريحة" className="about-img" />
            <div className="about-img-tint" />
          </div>
          <div className="about-img-label">
            <span className="about-img-year">الرياض — العليا</span>
          </div>
          <div className="about-hex-bg">
            <svg viewBox="0 0 200 230" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="100,6 194,54 194,176 100,224 6,176 6,54" stroke="rgba(139,90,43,0.14)" strokeWidth="1.5" />
            </svg>
          </div>
        </motion.div>

        {/* Left: text */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">قصتنا</span>

          <h2 className="about-headline">
            مكان يجمع<br /><em>الأصالة والتميّز</em>
          </h2>

          <div className="about-rule" />

          <p className="about-body">
            دوك كافيه وُلد من شغف حقيقي بالقهوة المتخصصة وحب الضيافة السعودية. نحن نؤمن بأن كل كوب قهوة يحمل قصة، وكل زيارة تستحق لحظة لا تُنسى.
          </p>
          <p className="about-body">
            بتصميم يمزج بين الدفء الأصيل واللمسات العصرية، يمنحك دوك مساحة للراحة والاستمتاع بكل تفصيلة — من أجود حبوب القهوة إلى أجواء المكان التي تأسرك من اللحظة الأولى.
          </p>

          <a href="#gallery" className="about-cta">
            <span>استكشف المكان</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;