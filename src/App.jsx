import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import MembershipPlans from "./components/MembershipPlans";
import Trainers from "./components/Trainers";
import Gallery from "./components/Gallery";
import Transformations from "./components/Transformations";
import Testimonials from "./components/Testimonials";
import BMICalculator from "./components/BMICalculator";
import Blog from "./components/Blog";
import FAQs from "./components/FAQs";
import Contact from "./components/Contact";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <MembershipPlans />
      <Trainers />
      <Gallery />
      <Transformations />
      <Testimonials />
      <BMICalculator />
      <Blog />
      <FAQs />
      <Contact />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;