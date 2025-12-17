// components/AboutSection.jsx
import React, { useEffect } from "react";
import "./aboutus.css";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false, // allows reverse animations
      offset: 120,
      easing: "ease-in-out",
    });
    AOS.refresh();
  }, []);

  return (
    <section
      className="about-section"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      <div className="about-overlay">
        <div className="about-container">

          {/* TEXT CONTENT */}
          <div className="about-content" data-aos="fade-right" data-aos-once="false" data-aos-anchor-placement="top-bottom">
            <span className="about-subtitle">About Our Company</span>

            <h2 className="about-title" data-aos="fade-up" data-aos-delay="100" data-aos-once="false">
              We Create Amazing
              <span className="highlight"> Digital Experiences</span>
              That Drive Success
            </h2>

            <p className="about-text" data-aos="fade-up" data-aos-delay="200" data-aos-once="false">
              We are a team of passionate designers, developers, and strategists
              dedicated to creating exceptional digital solutions.
            </p>

            <p className="about-text" data-aos="fade-up" data-aos-delay="300" data-aos-once="false">
              With years of experience and a commitment to innovation, we help
              businesses transform their digital presence.
            </p>

            <div className="about-features" data-aos="fade-up" data-aos-delay="400" data-aos-once="false">
              <div className="feature"><span>✓</span> Innovative Design Solutions</div>
              <div className="feature"><span>✓</span> Expert Development Team</div>
              <div className="feature"><span>✓</span> Timely Project Delivery</div>
              <div className="feature"><span>✓</span> 24/7 Customer Support</div>
            </div>

            <button className="about-btn" data-aos="zoom-in" data-aos-delay="500" data-aos-once="false">
              Learn More About Us →
            </button>
          </div>

          {/* IMAGE CONTENT */}
          <div className="about-image-wrapper" data-aos="fade-left" data-aos-once="false" data-aos-anchor-placement="top-bottom">
            <div className="image-container">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                alt="Team"
                className="about-image"
                data-aos="zoom-in"
                data-aos-once="false"
              />

              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80"
                alt="Office"
                className="aboutim-2"
                data-aos="fade-right"
                data-aos-delay="200"
                data-aos-once="false"
              />

              <img
                src="https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&w=400&q=80"
                alt="Projects"
                className="aboutim-3"
                data-aos="fade-left"
                data-aos-delay="300"
                data-aos-once="false"
              />
            </div>

            {/* FLOATING STATS */}
            <div className="floating-stats">
              <div className="floating-stat" data-aos="flip-left" data-aos-once="false">
                <div className="stat-number">150+</div>
                <div className="stat-label">Projects</div>
              </div>

              <div className="floating-stat" data-aos="flip-right" data-aos-delay="150" data-aos-once="false">
                <div className="stat-number">50+</div>
                <div className="stat-label">Clients</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
