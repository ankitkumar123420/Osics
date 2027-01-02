import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Sectors from "./Pages/SectorDetails";
import CompanyProfile from "./Pages/CompanyProfile";
import SectorDetails from "./Pages/SectorDetails";
import VisionMission from "./Pages/VisionMission";
import Projects from "./Pages/Projects";
import ProjectDetails from "./Pages/ProjectDetails";
import Certification from "./Pages/Certification";
import Services from "./Pages/Services";
import Awards from "./Pages/Awards";
import Careers from "./Pages/Careers";
import Contact from "./Pages/Contact";

// Admin layout and authentication
import AdminLayout from "./Layouts/AdminLayout";
import { AuthProvider } from "./Context/AuthContext";
import ProtectedAdminRoute from "./Components/Admin/Common/ProtectedAdminRoute";
import SuperAdminRoute from "./Components/Admin/ManageAdmins/SuperAdminRoute";

// Admin pages
import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import ManageProjects from "./Pages/Admin/ManageProjects";
import AddProject from "./Pages/Admin/AddProject";
import EditProject from "./Pages/Admin/EditProject";
import ManageCertifications from "./Pages/Admin/ManageCertifications";
import ManageApplications from "./Pages/Admin/ManageApplications";
import ManageEnquiries from "./Pages/Admin/ManageEnquiries";
import ManageAdmins from "./Pages/Admin/ManageAdmins";
import {
  fetchAdmins,
  createAdmin,
  updateAdminStatus,
} from "./API/adminApi";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/sectors/:slug" element={<SectorDetails />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/certifications" element={<Certification />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceSlug" element={<Services />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Authentication state is shared across all admin routes. */}
        <Route
          element={
            <AuthProvider>
              <Outlet />
            </AuthProvider>
          }
        >
          {/* Login is accessible without an authenticated session. */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* All dashboard routes require a verified administrator. */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />

              <Route path="projects" element={<ManageProjects />} />
              <Route path="projects/add" element={<AddProject />} />
              <Route path="projects/edit/:id" element={<EditProject />} />

              <Route
                path="certifications"
                element={<ManageCertifications />}
              />

              <Route
                path="applications"
                element={<ManageApplications />}
              />

              <Route
                path="enquiries"
                element={<ManageEnquiries />}
              />

              {/* Only an active super admin may access this page. */}
              <Route
                path="manage-admins"
                element={
                  <SuperAdminRoute>
                    <ManageAdmins
                      fetchAdmins={fetchAdmins}
                      createAdmin={createAdmin}
                      updateAdminStatus={updateAdminStatus}
                    />
                  </SuperAdminRoute>
                }
              />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
