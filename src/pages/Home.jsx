import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Services from "../components/Services";
import ReviewsCarousel from "../components/ReviewsCarousel";
import TrustBar from "../components/TrustBar";
import Footer from "../components/Footer";

function HomePage() {
  return (
    <main className="min-h-screen bg-[#fffdf1] text-[#062f17]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Services />
      <ReviewsCarousel />
      <TrustBar />
      <Footer />
    </main>
  );
}

export default HomePage;
