function FAQs() {
  const faqs = [
    {
      question: "Do you offer a free trial?",
      answer:
        "Yes, we offer a one-day free trial so you can experience our facilities before joining.",
    },
    {
      question: "Are personal trainers available?",
      answer:
        "Yes, certified personal trainers are available for customized workout plans.",
    },
    {
      question: "What are the gym timings?",
      answer:
        "Monday to Saturday: 5:00 AM – 10:00 PM, Sunday: 6:00 AM – 12:00 PM.",
    },
    {
      question: "Do beginners need prior experience?",
      answer:
        "Not at all. Our trainers guide beginners step by step.",
    },
    {
      question: "Is parking available?",
      answer:
        "Yes, we provide parking facilities for our members.",
    },
    {
      question: "Do you provide diet guidance?",
      answer:
        "Yes, nutrition and diet guidance are included in selected membership plans.",
    },
  ];

  return (
    <section id="faqs" className="faqs">
      <div className="section-header">
        <p className="section-tag">FREQUENTLY ASKED QUESTIONS</p>

        <h2>Got Questions? We've Got Answers</h2>

        <p>
          Find answers to the most common questions about FitZone.
        </p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-card">
            <h3>{faq.question}</h3>

            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQs;