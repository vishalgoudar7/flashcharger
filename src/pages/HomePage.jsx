import Navbar from "../Component/Navbar";
import Hero from "../Component/Hero";
import WhyChooseUs from "../Component/WhyChooseUs";
import Specifications from "../Component/Specifications";
import HowItWorks from "../Component/HowItWorks";
import FAQ from "../Component/FAQ";
import LeadForm from "../Component/LeadForm";
import Testimonials from "../Component/Testimonials";
import Footer from "../Component/Footer";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <AboutUs /> */}
      <WhyChooseUs />
      <HowItWorks />
      <Specifications />
      <FAQ />
      <LeadForm />
      <Testimonials />
      <Footer />
    </> 
  );
}

export default HomePage;
