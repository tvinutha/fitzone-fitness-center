function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Mehta",
      review:
        "FitZone completely changed my fitness journey. The trainers are supportive and the environment is amazing.",
    },
    {
      name: "Priya Sharma",
      review:
        "The gym is clean, well-equipped, and the workout programs are very effective.",
    },
    {
      name: "Arun Kumar",
      review:
        "I lost 12 kg in 4 months. The trainers guided me every step of the way.",
    },
    {
      name: "Sneha Reddy",
      review:
        "Excellent facilities and a motivating community. Highly recommended!",
    },
    {
      name: "Vikram Singh",
      review:
        "The best fitness center in the area with affordable membership plans.",
    },
    {
      name: "Anjali Verma",
      review:
        "I love the group classes and personal attention from trainers.",
    },
  ];

  return (
    <section className="testimonials">
      <div className="section-header">
        <p className="section-tag">TESTIMONIALS</p>

        <h2>What Our Members Say</h2>

        <p>
          Hear from people who have transformed their lives with FitZone.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <h3>{item.name}</h3>

            <p>⭐⭐⭐⭐⭐</p>

            <p>"{item.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;