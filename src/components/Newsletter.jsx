function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <p className="section-tag">STAY CONNECTED</p>

        <h2>Get Fitness Tips & Exclusive Offers</h2>

        <p>
          Subscribe to our newsletter and receive workout tips,
          nutrition advice, and special membership offers directly
          in your inbox.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
          />

          <button type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;