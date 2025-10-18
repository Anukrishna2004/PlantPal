import React from "react";
import "../styles/Home.css";
import logo from '../Plants/intro.png';
function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Bring Nature to Your Desk</h1>
          <p>Beautiful plants to refresh your space and mind.</p>
          <div className="quotes">
  <p>“Plants give us oxygen for the lungs and for the soul.”</p>
  <p>“To plant a garden is to believe in tomorrow.”</p>
</div>

          <button className="hero-btn">Rent Now</button>
        </div>

        <div className="hero-image">
          <img src={logo} alt="Plants Collection" />
        </div>
      </section>

      {/* New About Section */}
      <section className="about">
        <div className="about-left">
          <h2>Bringing Nature to Your Home</h2>
        </div>
        <div className="about-right">
          <p>
            We offer a wide variety of houseplants, succulents, and air plants 
            to brighten your home and enhance your well-being. Whether you're a 
            seasoned plant parent or just starting your green journey, we have 
            the perfect plant for you.
          </p>
        </div>
      </section>
   <section className="testimonials">
  <h2>What Our Customers Say</h2>
  <div className="testimonial-slider">
    <div className="testimonial-track">
      <blockquote>
        "My desk feels alive again!"
        <span>– Priya</span>
      </blockquote>
      <blockquote>
        "Affordable and hassle-free plant rentals."
        <span>– Arjun</span>
      </blockquote>
      <blockquote>
        "The plants are so fresh and delivery was quick."
        <span>– Meera</span>
      </blockquote>
      <blockquote>
        "I love the variety — my office looks amazing now."
        <span>– Rahul</span>
      </blockquote>
      <blockquote>
        "Great service and healthy plants every time."
        <span>– Kavya</span>
      </blockquote>
    </div>
  </div>
</section>
    </div>
  );
}

export default Home;
