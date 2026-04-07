import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PressBar from "./components/PressBar";
import WelcomeSection from "./components/WelcomeSection";
import ProductFeatureSection from "./components/ProductFeatureSection";
import ProductGrid from "./components/ProductGrid";
import InstagramBanner from "./components/InstagramBanner";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen">
      <AnnouncementBar />

      <Navbar />

      <HeroSection />

      <PressBar />

      <WelcomeSection />

      <ProductFeatureSection />

      <ProductGrid />

      <InstagramBanner />
      <Footer />
    </div>
  );
};

export default App;
