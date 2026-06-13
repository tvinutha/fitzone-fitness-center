function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-tagline">WELCOME TO FITZONE FITNESS CENTER</p>

        <h1>
          TRANSFORM YOUR BODY,
          <br />
          TRANSFORM YOUR LIFE
        </h1>

        <p className="hero-description">
          Achieve your fitness goals with expert trainers,
          modern equipment, and personalized workout plans
          designed just for you.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Join Now</button>
          <button className="secondary-btn">Book Free Trial</button>
        </div>

        <div className="hero-stats">
          <div>
            <h2>500+</h2>
            <p>Members</p>
          </div>

          <div>
            <h2>10+</h2>
            <p>Certified Trainers</p>
          </div>

          <div>
            <h2>15+</h2>
            <p>Fitness Programs</p>
          </div>

          <div>
            <h2>8+</h2>
            <p>Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;