import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Sectors from "./Pages/SectorDetails";
import CompanyProfile from "./Pages/CompanyProfile";
import SectorDetails from "./Pages/SectorDetails";
import VisionMission from "./Pages/VisionMission";
import Projects from "./Pages/Projects";
import ProjectDetails from "./Pages/ProjectDetails";
 
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/company-profile" element={<CompanyProfile/>} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/sectors/:slug" element={<SectorDetails />} />
          <Route path="/vision-mission" element={<VisionMission/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/projects/:slug" element={<ProjectDetails/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;