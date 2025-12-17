import React from "react";
import "./customerreview.css";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="header">
          <p className="subtitle">
            2,157 people have said how good Rareblocks
          </p>
          <h2 className="title">
            Our happy clients say about us
          </h2>
        </div>

        <div className="reviews-link">
          <a href="#">Check all 2,157 reviews</a>
        </div>

        <div className="cards-wrapper">
          <div className="gradient-bg"></div>

          <div className="cards-grid">
            {/* CARD 1 */}
            <div className="testimonial-card" data-aos="fade-up">
              <div className="card-content">
                <div className="stars">★★★★★</div>

                <p className="quote">
                  “You made it so simple. My new site is so much faster and easier
                  to work with than my old site.”
                </p>

                <div className="author">
                  <img
                    src="https://cdn.rareblocks.xyz/collection/clarity/images/testimonial/4/avatar-male-1.png"
                    alt=""
                  />
                  <div>
                    <h4>Leslie Alexander</h4>
                    <span>Freelance React Developer</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="150">
              <div className="card-content">
                <div className="stars">★★★★★</div>

                <p className="quote">
                  “Simply the best. Better than all the rest. I’d recommend this
                  product to beginners and advanced users.”
                </p>

                <div className="author">
                  <img
                    src="https://cdn.rareblocks.xyz/collection/clarity/images/testimonial/4/avatar-male-2.png"
                    alt=""
                  />
                  <div>
                    <h4>Jacob Jones</h4>
                    <span>Digital Marketer</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="300">
              <div className="card-content">
                <div className="stars">★★★★★</div>

                <p className="quote">
                  “I cannot believe that I have got a brand new landing page. It
                  was super easy to edit and publish.”
                </p>

                <div className="author">
                  <img
                    src="https://cdn.rareblocks.xyz/collection/clarity/images/testimonial/4/avatar-female.png"
                    alt=""
                  />
                  <div>
                    <h4>Jenny Wilson</h4>
                    <span>Graphic Designer</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
