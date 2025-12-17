import React, { useEffect } from "react";
import "./services.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaHome, FaBed, FaCubes, FaTools, FaBuilding, FaRocket, FaDesktop, FaCheck, FaArrowRight
} from "react-icons/fa";
import { MdKitchen } from "react-icons/md";

const services = [
  {
    id: 1,
    icon: <FaHome />,
    title: "Residential Interiors",
    description: "Transforming homes into personalized sanctuaries with elegant and functional designs.",
    features: ["Living Rooms", "Bedrooms", "Full Home Makeovers", "Custom Furniture"]
  },
  {
    id: 2,
    icon: <FaBed />,
    title: "Bedroom Design",
    description: "Creating serene and luxurious bedrooms tailored to your lifestyle and comfort.",
    features: ["Master Suites", "Guest Rooms", "Kids Bedrooms", "Wardrobe Design"]
  },
  {
    id: 3,
    icon: <MdKitchen />,
    title: "Kitchen Design",
    description: "Modern, efficient kitchens that blend style with practicality for everyday living.",
    features: ["Modular Kitchens", "Island Layouts", "Smart Storage", "Premium Finishes"]
  },
  {
    id: 4,
    icon: <FaCubes />,
    title: "3D Visualization",
    description: "Photorealistic 3D renders to help you visualize your dream space before construction.",
    features: ["360° Views", "Walkthroughs", "Material Selection", "Quick Revisions"]
  },
  {
    id: 5,
    icon: <FaTools />,
    title: "Home Renovation",
    description: "Complete renovation services turning outdated spaces into modern masterpieces.",
    features: ["Structural Changes", "Electrical & Plumbing", "Flooring & Painting", "Turnkey Execution"]
  },
  {
    id: 6,
    icon: <FaBuilding />,
    title: "Commercial Interiors",
    description: "Professional office and retail spaces designed for productivity and brand identity.",
    features: ["Corporate Offices", "Retail Stores", "Cafes & Restaurants", "Ergonomic Layouts"]
  }
];

const ServicesSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,   // allows reverse animation
      offset: 120,
      easing: "ease-in-out",
      mirror:false,
    });
    AOS.refresh();
  }, []);

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* Header */}
        <div className="services-header" data-aos="fade-down" data-aos-once="false">
          <span className="section-badge">Our Services</span>
          <h2 className="section-title">
            Premium <span className="highlight">Interior Solutions</span>
          </h2>
          <p className="section-description">
            We craft timeless interiors that reflect your personality and elevate your living experience.
            From concept to completion, our expert team delivers exceptional design and execution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              data-aos-duration="800"
              data-aos-once="false"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="service-icon">
                <div className="icon-background">{service.icon}</div>
              </div>

              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <FaCheck className="feature-check-icon" />
                      <span className="feature-text">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="learn-more" data-aos="fade-right" data-aos-once="false">
                  <span className="learn-more-text">Learn More</span>
                  <FaArrowRight className="learn-more-arrow-icon" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="services-cta" data-aos="fade-up" data-aos-delay="300" data-aos-once="false">
          <h3 className="cta-title">Ready to Transform Your Space?</h3>
          <p className="cta-description">
            Book a free consultation today and let's create the interior of your dreams.
          </p>

          <div className="cta-buttons">
            <a href="#contact" className="cta-button primary">
              <span><FaRocket /> Start Project</span>
            </a>
            <a href="#portfolio" className="cta-button secondary">
              <span><FaDesktop /> View Portfolio</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
