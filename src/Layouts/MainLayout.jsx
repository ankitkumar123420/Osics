import { Outlet } from "react-router-dom";
import Navbar from "../Components/Common/Navbar";

const MainLayout = () => {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout; 