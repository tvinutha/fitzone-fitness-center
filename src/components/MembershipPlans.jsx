function MembershipPlans() {
  const plans = [
    {
      name: "Student Plan",
      price: "₹999/month",
      features: [
        "Gym Access",
        "Basic Guidance",
        "Locker Facility",
      ],
    },
    {
      name: "Monthly Plan",
      price: "₹1,500/month",
      features: [
        "Unlimited Gym Access",
        "Trainer Support",
        "Locker Facility",
        "Group Classes",
      ],
    },
    {
      name: "Quarterly Plan",
      price: "₹4,000/3 months",
      features: [
        "Unlimited Gym Access",
        "Trainer Support",
        "Group Classes",
        "Diet Guidance",
      ],
    },
    {
      name: "Annual Plan",
      price: "₹12,000/year",
      popular: true,
      features: [
        "Unlimited Gym Access",
        "Personal Training",
        "Diet Guidance",
        "Group Classes",
        "Priority Support",
      ],
    },
    {
      name: "Couple Plan",
      price: "₹2,500/month",
      features: [
        "Access for 2 Members",
        "Trainer Support",
        "Group Classes",
      ],
    },
    {
      name: "Corporate Plan",
      price: "Custom Pricing",
      features: [
        "Team Memberships",
        "Flexible Scheduling",
        "Special Discounts",
      ],
    },
  ];

  return (
    <section id="plans" className="membership-plans">
      <div className="section-header">
        <p className="section-tag">MEMBERSHIP PLANS</p>

        <h2>Choose the Plan That Fits You</h2>

        <p>
          Flexible membership options designed to suit every lifestyle and fitness goal.
        </p>
      </div>

      <div className="plans-grid">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`plan-card ${plan.popular ? "popular" : ""}`}
          >
            {plan.popular && <span>Most Popular</span>}

            <h3>{plan.name}</h3>

            <h2>{plan.price}</h2>

            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>✅ {feature}</li>
              ))}
            </ul>

            <button>Join Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MembershipPlans;