import "./App.css";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";

import AdminLayout from "./components/Dashboard/AdminLayout";
import MultiStepForm from "./pages/User/UserCreation/MultiStepForm";
import Attendence from "./pages/Attendence/Attendence";

import LeaveApproval from "./pages/Leave/LeaveApproval";
import AttendenceDashboard from "./pages/AttendenceDashboard";
import User from "./pages/User/User";
import UpdateAttendence from "./pages/Attendence/UpdateAttendence";
import UpdateLeaveDetail from "./pages/Leave/UpdateLeaveDetail";
import CreateLeaveDetail from "./pages/Leave/CreateLeaveDetail";
import CreateHoliday from "./pages/Holiday/CreateHoliday";
import HolidayCalander from "./pages/Holiday/HolidayCalander";
import Calander from "./pages/Holiday/Calander";
import UserProfile from "./pages/User/UserProfile";
import UpdateUser from "./pages/User/UserUpdate/UpdateUser";
import UpdateUserInfo from "./pages/User/UserCreation/UpdateUserInfo";
import { ToastContainer } from "react-toastify";
import AnnouncementDashboard from "./pages/Announcement/AnnouncementDashboard";
import CreateAnnouncement from "./pages/Announcement/CreateAnnouncement";
import ChangePassword from "./pages/ChangePassword/ChangePassword";
import OneTimePassword from "./pages/ChangePassword/OneTimePassword";
import NewPassword from "./pages/ChangePassword/NewPassword";

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/change-password/otp" element={<OneTimePassword/>} />
        <Route path="/change-password/new-password" element={<NewPassword />} />
        <Route path="/" element={<AdminLayout />}>
          <Route path="/user" element={<User />} />
          <Route path="/user/create" element={<MultiStepForm />} />
          <Route path="/users/update-user/:userId" element={<UpdateUser />} />
          <Route
            path="/users/update-user-info/:userId"
            element={<UpdateUserInfo />}
          />
          <Route path="/user/profile/:userId" element={<UserProfile />} />
          <Route path="/attendence" element={<Attendence />} />
          <Route
            path="/attendence/update/:userId"
            element={<UpdateAttendence />}
          />
          <Route path="/holiday-calander" element={<HolidayCalander />} />
          <Route path="/calander" element={<Calander />} />
          <Route path="/leave-approval" element={<LeaveApproval />} />
          <Route
            path="/leave-approval/create"
            element={<CreateLeaveDetail />}
          />
          <Route
            path="/leave-approval/update/:userId"
            element={<UpdateLeaveDetail />}
          />
          <Route
            path="/calander/create-holiday"
            element={<CreateHoliday date={new Date()} />}
          />
          <Route
            path="/attendence-dashboard"
            element={<AttendenceDashboard />}
          />
          <Route path="/announcement" element={<AnnouncementDashboard />} />
          <Route path="/announcement/create" element={<CreateAnnouncement />} />
          {/* <Route index element={<Home/>}/>
        <Route path='/users/create-user' element={<CreateUSer/>}/>
        
        
        <Route path='/attendence/report/:userId' element={<AttendenceDashboardUser />}/>
        <Route path='/attendence/update/:userId' element={<CreateAttendence/>}/> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
