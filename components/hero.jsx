import React, { useState, useEffect, useRef } from "react";
import "./hero.css";
import img1 from "../images/1.jpg";
import img2 from "../images/2.jpg";
import img3 from "../images/3.jpg";

const slidesData = [
  { image: img1, title: "Welcome to Nature", description: "Explore the beauty of the world with us.", buttonText: "Explore Now" },
  { image: img2, title: "City Lights", description: "Feel the energy of the city nightlife.", buttonText: "Discover More" },
  { image: img3, title: "Adventure Awaits", description: "Find your next adventure in the mountains.", buttonText: "Start Adventure" }
];

// clone first & last
const slides = [
  slidesData[slidesData.length - 1],
  ...slidesData,
  slidesData[0]
];

function HeroSlider() {
  const [current, setCurrent] = useState(1);
  const [transition, setTransition] = useState(true);
  const trackRef = useRef(null);
  const timeoutRef = useRef(null);

  const next = () => {
    setCurrent((prev) => prev + 1);
    setTransition(true);
  };

  const prev = () => {
    setCurrent((prev) => prev - 1);
    setTransition(true);
  };

  const goToSlide = (index) => {
    setCurrent(index + 1); // +1 because of cloned first slide
    setTransition(true);
  };

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5000);
    
    return () => {
      clearInterval(timer);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Infinite reset
  useEffect(() => {
    const track = trackRef.current;
    
    if (current === slides.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setTransition(false);
        setCurrent(1);
      }, 800);
    }

    if (current === 0) {
      timeoutRef.current = setTimeout(() => {
        setTransition(false);
        setCurrent(slides.length - 2);
      }, 800);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [current]);

  // Re-enable transition after reset
  useEffect(() => {
    if (!transition) {
      // Force reflow to apply the reset
      trackRef.current.offsetHeight;
      // Re-enable transition after a small delay
      const timer = setTimeout(() => {
        setTransition(true);
      }, 50);
      
      return () => clearTimeout(timer);
    }
  }, [transition]);

  return (
    <div className="hero-slider">
      <div
        ref={trackRef}
        className={`slider-track ${transition ? "with-transition" : ""}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h2 className="title" style={{'color': "white"}}>{slide.title}</h2>
              <p className="desc">{slide.description}</p>
              <button className="cta-button">{slide.buttonText}</button>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="arrows">
        <button className="arrow" onClick={prev}>&#10094;</button>
        <button className="arrow" onClick={next}>&#10095;</button>
      </div>

      {/* Dots Indicator */}
      <div className="slider-dots">
        {slidesData.map((_, index) => (
          <button
            key={index}
            className={`dot ${current === index + 1 ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          key={current}
          style={{ 
            animationDuration: "5s",
            animationPlayState: transition ? "running" : "paused" 
          }}
        />
      </div>

      {/* Decorative floating elements */}
      <div className="floating-element floating-element-1"></div>
      <div className="floating-element floating-element-2"></div>
      <div className="floating-element floating-element-3"></div>
    </div>
  );
}

export default HeroSlider;