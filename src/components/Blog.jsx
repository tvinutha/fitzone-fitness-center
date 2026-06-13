function Blog() {
  const blogs = [
    {
      title: "5 Tips for Effective Weight Loss",
      description:
        "Learn simple habits that can help you lose weight in a healthy and sustainable way.",
    },
    {
      title: "Beginner's Guide to Strength Training",
      description:
        "Everything you need to know before starting your fitness journey.",
    },
    {
      title: "Why Recovery Days Matter",
      description:
        "Discover how rest and recovery improve performance and prevent injuries.",
    },
    {
      title: "Healthy Eating Made Simple",
      description:
        "Easy nutrition tips to support your fitness goals without complicated diets.",
    },
    {
      title: "Cardio vs Strength Training",
      description:
        "Understand the benefits of both and how to balance them effectively.",
    },
    {
      title: "How to Stay Motivated",
      description:
        "Practical strategies to maintain consistency and achieve long-term results.",
    },
  ];

  return (
    <section id="blog" className="blog">
      <div className="section-header">
        <p className="section-tag">FITNESS BLOG</p>

        <h2>Fitness Tips & Expert Advice</h2>

        <p>
          Stay informed with useful articles, fitness tips, and expert guidance.
        </p>
      </div>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <div key={index} className="blog-card">
            <h3>{blog.title}</h3>

            <p>{blog.description}</p>

            <button>Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;