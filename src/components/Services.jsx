function Services() {
  const services = [
    {
      title: "Personal Training",
      description:
        "One-on-one coaching tailored to your fitness goals.",
    },
    {
      title: "Weight Loss Programs",
      description:
        "Structured programs designed to help you lose weight effectively.",
    },
    {
      title: "Strength Training",
      description:
        "Build muscle and improve overall strength safely.",
    },
    {
      title: "Cardio Training",
      description:
        "Boost endurance and improve heart health.",
    },
    {
      title: "Zumba Classes",
      description:
        "Fun, energetic dance workouts for all fitness levels.",
    },
    {
      title: "Yoga Sessions",
      description:
        "Improve flexibility, balance, and mental well-being.",
    },
    {
      title: "Nutrition Guidance",
      description:
        "Get diet recommendations to support your fitness journey.",
    },
    {
      title: "Group Workouts",
      description:
        "Stay motivated with instructor-led group sessions.",
    },
    {
      title: "Functional Training",
      description:
        "Enhance mobility, coordination, and everyday strength.",
    },
  ];

  return (
    <section id="services" className="services">
      <div className="section-header">
        <p className="section-tag">OUR SERVICES</p>

        <h2>Fitness Programs Designed for Everyone</h2>

        <p>
          From beginners to experienced athletes, we offer a wide
          range of programs to help you achieve your goals.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;