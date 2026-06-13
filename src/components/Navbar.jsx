import { FaDumbbell } from "react-icons/fa";

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <FaDumbbell />
        <span>FitZone</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#plans">Plans</a></li>
        <li><a href="#trainers">Trainers</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#faqs">FAQs</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="join-btn">Join Now</button>
    </nav>
  );
}

export default Navbar;