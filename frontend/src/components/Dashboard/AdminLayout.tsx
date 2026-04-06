import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { toast, ToastContainer } from "react-toastify";

const AdminLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };
  if (!localStorage.getItem("token")) {
    toast.error("Login to continue!");
    navigate("/");
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Full-width Header */}
      <Navbar />

      {/* Sidebar and Content Below */}
      <div className="flex grow overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          toggleSidebar={toggleSidebar}
        />

        {/* Main Content */}
        <div className="flex-grow p-4 overflow-y-auto bg-white">
          <ToastContainer />
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
