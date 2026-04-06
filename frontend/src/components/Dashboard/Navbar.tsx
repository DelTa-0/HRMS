import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faUser, faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import http from "../../api/http";
import type { IUser } from "../../pages/Attendence/Attendence";
import { NotificationsMenu } from "../NotificationsMenu";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] =
    useState(false);
  const navigate = useNavigate();
  const [profile, setProfile] = useState<IUser>();

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const toggleNotificationDropdown = () =>
    setIsNotificationDropdownOpen(!isNotificationDropdownOpen);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };
  useEffect(() => {
    const handleProfile = async () => {
      const res = await http.get("/users/profile");
      setProfile(res.data.data);
      // navigate(`/user/profile/${res.data.data.id}`);
    };
    handleProfile();
  }, []);
  console.log(profile, "checking profile data");

  return (
    <header className="w-full bg-white shadow p-4 sticky z-1">
      <nav className="flex justify-between items-center">
        {/* Logo and system name */}
        <div className="text-2xl font-bold flex gap-2 items-center">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold leading-none tracking-[0.15em] text-blue-500 uppercase">
              Kotuko
            </h2>
            <span className="text-[0.6rem] font-semibold tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-0.5">
              Nepal pvt. ltd
            </span>
          </div>
        </div>
        {/* Search bar and icons */}
        <div className="flex items-center space-x-6">
          {/* Notification icon */}
          <NotificationsMenu/>

          {/* Dropdown for profile */}
          <div className="relative">
            <button
              className="flex items-center space-x-2"
              onClick={toggleDropdown}
            >
              <FontAwesomeIcon icon={faUser} />
              <span className="hidden md:block font-medium">
                {profile?.firstName}
              </span>
              <FontAwesomeIcon icon={faCaretDown} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-4 w-48 bg-white shadow-md rounded-md z-10">
                <ul className="py-2">
                  <Link
                    to={`/user/profile/${profile?.id}`}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    // onClick={handleProfile}
                  >
                    Profile
                  </Link>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    Settings
                  </li>
                  <li
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={handleLogout}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
