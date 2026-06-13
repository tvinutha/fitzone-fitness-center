function WhyChooseUs() {
  const reasons = [
    {
      title: "Certified Trainers",
      description:
        "Get guidance from experienced and certified fitness professionals.",
    },
    {
      title: "Modern Equipment",
      description:
        "Train using high-quality equipment designed for all fitness levels.",
    },
    {
      title: "Flexible Memberships",
      description:
        "Choose plans that fit your schedule and budget.",
    },
    {
      title: "Personalized Support",
      description:
        "Receive customized workout and nutrition guidance.",
    },
    {
      title: "Clean & Hygienic",
      description:
        "Enjoy a safe, well-maintained, and hygienic workout environment.",
    },
    {
      title: "Fitness Community",
      description:
        "Stay motivated with a supportive and energetic community.",
    },
  ];

  return (
    <section className="why-choose-us">
      <div className="section-header">
        <p className="section-tag">WHY CHOOSE FITZONE</p>
        <h2>Everything You Need to Reach Your Goals</h2>
        <p>
          We combine expertise, motivation, and world-class facilities
          to help you become the best version of yourself.
        </p>
      </div>

      <div className="reasons-grid">
        {reasons.map((reason, index) => (
          <div key={index} className="reason-card">
            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;