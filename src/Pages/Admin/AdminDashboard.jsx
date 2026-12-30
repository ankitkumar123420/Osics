import DashboardHeader from "../../Components/Admin/Dashboard/DashboardHeader";
import DashboardStats from "../../Components/Admin/Dashboard/DashboardStats";
import QuickActions from "../../Components/Admin/Dashboard/QuickActions";
import RecentProjects from "../../Components/Admin/Dashboard/RecentProjects";

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <DashboardHeader adminName="Admin" />

      <DashboardStats />
      <QuickActions/>
      <RecentProjects/>
    </div>
  );
};

export default AdminDashboard;