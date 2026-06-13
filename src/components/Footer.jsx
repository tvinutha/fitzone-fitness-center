function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>FitZone Fitness Center</h2>

          <p>
            Empowering individuals to achieve healthier and stronger lives
            through expert guidance, modern facilities, and a supportive
            fitness community.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#plans">Plans</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📞 +91 98765 43210</p>
          <p>✉️ fitzonefitness@gmail.com</p>
          <p>📍 Bengaluru, Karnataka</p>
        </div>

        <div className="footer-section">
          <h3>Opening Hours</h3>

          <p>Mon – Sat: 5:00 AM – 10:00 PM</p>
          <p>Sunday: 6:00 AM – 12:00 PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 FitZone Fitness Center. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;