function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="section-header">
        <p className="section-tag">OUR GALLERY</p>

        <h2>Take a Look Inside FitZone</h2>

        <p>
          Explore our facilities, training sessions, and the energetic
          atmosphere that keeps our members motivated every day.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div key={index} className="gallery-item">
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;