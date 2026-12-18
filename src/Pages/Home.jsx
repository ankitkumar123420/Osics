import Navbar from "../Components/Common/Navbar";
import AboutSection from "../Components/Home/AboutSection";
import HeroSection from "../Components/Home/HeroSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
       
      <HeroSection/>
      <AboutSection/>
    </div>
  );
};

export default Home;