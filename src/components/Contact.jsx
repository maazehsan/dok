import { motion } from 'framer-motion';
import './Contact.css';

const MapPin = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
);
const Phone = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const Clock = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const InstaIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const Twitter = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
);
const Snap = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8 2 5 5 5 9v2c0 1-1 2-2 3 1 .5 2 1 3 1 0 1 .5 2 1.5 2.5C8 18 10 19 12 19s4-1 4.5-1.5c1-.5 1.5-1.5 1.5-2.5 1 0 2-.5 3-1-1-1-2-2-2-3V9c0-4-3-7-7-7z"/></svg>
);

const ContactItem = ({ icon, text, sub }) => (
  <div className="contact-item">
    <span className="contact-item-icon">{icon}</span>
    <div>
      <p className="contact-item-text">{text}</p>
      {sub && <p className="contact-item-sub">{sub}</p>}
    </div>
  </div>
);

const maps = [
  {
    label: 'الفرع الأول',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.7123168780763!2d46.67842887442417!3d24.702414251565312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03271690262d%3A0x2164d7faba1b0ee!2z2K_ZiNmD!5e0!3m2!1sen!2s!4v1776583358401!5m2!1sen!2s',
  },
  {
    label: 'الفرع الثاني',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.8075288909185!2d46.64460647259424!3d24.733487201753753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f1daf14d9c999%3A0x47fdf0a37024327b!2z2K_ZiNmD!5e0!3m2!1sen!2s!4v1776583384657!5m2!1sen!2s',
  },
  {
    label: 'الفرع الثالث',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.194538871455!2d46.6171788744272!3d24.78879124812347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2ee3001328dfed%3A0x2e0b116e2af6da17!2z2K_ZiNmDINmC2YfZiNipINmF2K7Yqti12Kkg2Ygg2KjZitmD2LHZig!5e0!3m2!1sen!2s!4v1776583407071!5m2!1sen!2s',
  },
  {
    label: 'الفرع الرابع',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.546116273816!2d46.623777374428016!3d24.81099094723704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2ee50048cafa65%3A0x908502a152bfff19!2z2K_ZiNmDINmD2KfZgdmK2YcgLSDYp9mE2LXYrdin2YHYqQ!5e0!3m2!1sen!2s!4v1776583422675!5m2!1sen!2s',
  },
];

const Contact = () => {
  return (
    <section id="contact" className="contact" dir="rtl">
      <div className="contact-inner">
        {/* Right — Info */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">تواصل معنا</span>
          <h2 className="contact-headline">
            زورونا في<br /><em>دوك كافيه</em>
          </h2>

          <div className="contact-rule" />

          <div className="contact-items">
            <ContactItem icon={<MapPin />} text="العليا، الرياض" sub="المملكة العربية السعودية" />
            <ContactItem icon={<MapPin />} text="الصحافة، الرياض" sub="المملكة العربية السعودية" />
            <ContactItem icon={<MapPin />} text="شارع عبدالله بن شهوين، العقيق," sub="المملكة العربية السعودية" />
            <ContactItem icon={<MapPin />} text="التخصصي، المحمدية، الرياض" sub="المملكة العربية السعودية" />
            <ContactItem icon={<Phone />} text="+966 53 222 1498" />
            <ContactItem icon={<Clock />} text="السبت – الخميس  8:00 ص – 2:00 ص" sub="الجمعة  2:00 م – 2:00 ص" />
          </div>

          <div className="contact-socials">
            <a href="https://instagram.com/dokcafe24" className="contact-social-link" target="_blank" rel="noopener noreferrer"><InstaIcon /></a>
            <a href="#" className="contact-social-link"><Twitter /></a>
            <a href="#" className="contact-social-link"><Snap /></a>
          </div>
        </motion.div>

        {/* Left — Maps */}
        <motion.div
          className="contact-maps"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {maps.map((m, i) => (
            <div className="map-block" key={i}>
              <div className="map-label">
                <span className="map-dot" />
                <span className="map-title-text">{m.label}</span>
              </div>
              <div className="map-frame">
                <iframe
                  title={m.label}
                  src={m.src}
                  className="map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;