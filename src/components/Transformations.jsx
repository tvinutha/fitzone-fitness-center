function Transformations() {
  const stories = [
    {
      name: "Amit Kumar",
      achievement: "Lost 18 kg in 6 months",
      story:
        "With consistent training and nutrition guidance, Amit transformed his lifestyle and achieved his dream fitness goal.",
    },
    {
      name: "Neha Patel",
      achievement: "Gained strength and confidence",
      story:
        "Neha improved her overall fitness and built a healthier routine through personalized workouts.",
    },
    {
      name: "Rohan Singh",
      achievement: "Built muscle in 8 months",
      story:
        "Rohan followed our strength program and significantly improved his physique and endurance.",
    },
  ];

  return (
    <section className="transformations">
      <div className="section-header">
        <p className="section-tag">TRANSFORMATION STORIES</p>

        <h2>Real Results. Real Inspiration.</h2>

        <p>
          Discover how our members changed their lives through dedication,
          expert guidance, and the FitZone community.
        </p>
      </div>

      <div className="transformations-grid">
        {stories.map((story, index) => (
          <div key={index} className="transformation-card">
            <h3>{story.name}</h3>

            <h4>{story.achievement}</h4>

            <p>{story.story}</p>

            <button>Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Transformations;