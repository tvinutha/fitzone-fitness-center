function Trainers() {
  const trainers = [
    {
      name: "Rahul Sharma",
      specialization: "Strength & Conditioning",
      experience: "8 Years Experience",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a",
    },
    {
      name: "Priya Nair",
      specialization: "Yoga & Flexibility",
      experience: "6 Years Experience",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },
    {
      name: "Arjun Verma",
      specialization: "Weight Loss Expert",
      experience: "7 Years Experience",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },
    {
      name: "Sneha Reddy",
      specialization: "Zumba Instructor",
      experience: "5 Years Experience",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },
  ];

  return (
    <section id="trainers" className="trainers">
      <div className="section-header">
        <p className="section-tag">MEET OUR TRAINERS</p>

        <h2>Learn From the Best</h2>

        <p>
          Our certified trainers are committed to helping you
          achieve your fitness goals safely and effectively.
        </p>
      </div>

      <div className="trainers-grid">
        {trainers.map((trainer, index) => (
          <div key={index} className="trainer-card">
            <img
              src={trainer.image}
              alt={trainer.name}
            />

            <h3>{trainer.name}</h3>

            <p>{trainer.specialization}</p>

            <p>{trainer.experience}</p>

            <button>View Profile</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trainers;