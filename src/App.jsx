import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Company_Overview from "./Components/Abouts/Company-Overview/Company_Overview";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/company-overview" element={<Company_Overview/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;