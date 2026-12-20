import Navbar from "../Components/Common/Navbar";
import AboutSection from "../Components/Home/AboutSection";
import ClientsSection from "../Components/Home/ClientsSection";
import HeroSection from "../Components/Home/HeroSection";
import ProjectsSection from "../Components/Home/ProjectsSection";
import SectorsSection from "../Components/Home/SectorsSection";
import WhyChooseUs from "../Components/Home/WhyChooseUs";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
       
      <HeroSection/>
      <AboutSection/>
      <SectorsSection/>
      <ClientsSection/>
      <ProjectsSection />
      <WhyChooseUs />
    </div>
  );
};

export default Home;