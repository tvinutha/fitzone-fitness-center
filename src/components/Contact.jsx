function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <p className="section-tag">CONTACT US</p>

        <h2>Get In Touch With FitZone</h2>

        <p>
          Ready to start your fitness journey? Contact us today and take the
          first step toward a healthier lifestyle.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Information</h3>

          <p><strong>📞 Phone:</strong> +91 98765 43210</p>

          <p><strong>✉️ Email:</strong> fitzonefitness@gmail.com</p>

          <p>
            <strong>📍 Address:</strong> Main Road, Near City Center,
            Bengaluru, Karnataka
          </p>

          <p>
            <strong>🕒 Timings:</strong><br />
            Monday – Saturday: 5:00 AM – 10:00 PM<br />
            Sunday: 6:00 AM – 12:00 PM
          </p>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>

          <form>
            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;