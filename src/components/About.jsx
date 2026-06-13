function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <p className="section-tag">ABOUT FITZONE</p>

          <h2>Where Fitness Meets Passion</h2>

          <p>
            FitZone Fitness Center is dedicated to helping individuals
            achieve their fitness goals through expert guidance,
            modern facilities, and a motivating environment.
          </p>

          <p>
            Whether you're a beginner starting your fitness journey
            or an experienced athlete looking to push your limits,
            FitZone provides the support and resources you need.
          </p>

          <div className="about-highlights">
            <div>✅ Certified Trainers</div>
            <div>✅ Modern Equipment</div>
            <div>✅ Personalized Plans</div>
            <div>✅ Supportive Community</div>
          </div>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
            alt="Gym Workout"
          />
        </div>
      </div>
    </section>
  );
}

export default About;