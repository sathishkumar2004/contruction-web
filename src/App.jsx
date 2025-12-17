import { useEffect } from 'react';
import About from '../components/aboutus';
import CustomerReview from '../components/customerreview';
import Slider from '../components/hero';
import Navbar from '../components/navbar';
import ServiceSection from '../components/services';
import ReviewsCounter from '../components/counter';

function App() {

  useEffect(() => {
    window.scrollTo(0,0)
  }, []);
  

  return (
    <>
    <section >
      <Navbar />
    </section>
    <section id='home'>
      <Slider />
    </section>
    <section id='about'>
      <About />
    </section>
      <ServiceSection />
    <section>
      <CustomerReview />
    </section>
    <section>
       <ReviewsCounter/>
    </section>
      
      
      
      
      
      
      
    </>
  );
}

export default App;
