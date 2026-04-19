import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section" dir="rtl">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col brand-col">
            <h2 className="footer-logo">دوك<span className="logo-accent"> كافيه</span></h2>
            <p className="footer-bio">
              قهوة متخصصة بأجواء أصيلة — مكان يجمع بين دفء الضيافة السعودية وتميّز القهوة المختارة بعناية.
            </p>
          </div>

          {/* Links Column */}
          <div className="footer-col">
            <h3 className="footer-heading">استكشف</h3>
            <ul className="footer-links">
              <li><a href="#menu">القائمة</a></li>
              <li><a href="#our-story">قصتنا</a></li>
              <li><a href="#gallery">المعرض</a></li>
              <li><a href="#contact">تواصل معنا</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col">
            <h3 className="footer-heading">زيارة</h3>
            <ul className="footer-contact">
              <li>العليا، الرياض</li>
              <li>القيروان، الرياض</li>
              <li>النرجس، الرياض</li>
              <li>كاظمية، الرياض</li>
              <li dir="ltr">+966 53 222 1498</li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="footer-col">
            <h3 className="footer-heading">تابعنا</h3>
            <ul className="footer-links">
              <li><a href="https://instagram.com/dokcafe24" target="_blank" rel="noopener noreferrer">إنستقرام</a></li>
              <li><a href="#">تويتر</a></li>
              <li><a href="#">سناب شات</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>© {new Date().getFullYear()} دوك كافيه. جميع الحقوق محفوظة.</p>
          <div className="footer-policies">
            <a href="#">سياسة الخصوصية</a>
            <a href="#">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;