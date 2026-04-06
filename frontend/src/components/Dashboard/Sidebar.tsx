import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faUsers,
  faUsersCog,
  faArrowLeft,
  faArrowRight,
  faTicket,
  faCalendar,
  faChevronUp,
  faChevronDown,
  faPlus,
  faHandPointUp,
  faBook,
  faNoteSticky,
} from "@fortawesome/free-solid-svg-icons";
import { icon, type IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { ToastContainer } from "react-toastify";

interface SidebarItemProps {
  href: string;
  label: string;
  isCollapsed: boolean;
  icon: IconDefinition;
}

const SidebarItem = ({ href, label, isCollapsed, icon }: SidebarItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <li className="group">
      <Link
        to={href}
        className={`flex items-center py-2.5 px-4 outline-none  hover:bg-white transition no-underline hover:no-underline focus:no-underline active:no-underline ${
          isActive ? "bg-white border-y-2 border-blue-200 no-underline" : ""
        }`}
      >
        <ToastContainer />
        <FontAwesomeIcon icon={icon} />
        <span
          className={`text-black text-base font-medium leading-tight ml-4 text-nowrap ${
            isCollapsed ? "hidden" : "block"
          }`}
        >
          {label}
        </span>
      </Link>
    </li>
  );
};
const currentDate = new Date();
const getMonth = (currentDate.getMonth() + 1).toString().padStart(2, "0");
const getYear = currentDate.getFullYear().toString();
const getDay = currentDate.getDate().toString().padStart(2, "0");
const date = `${getYear}-${getMonth}-${getDay}`;

import React, { useState } from "react";

const Sidebar = ({ isCollapsed, toggleSidebar }: any) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const sidebarItems = [
    {
      href: `/attendence-dashboard?start_date=${date}&end_date=${date}`,
      label: "Dashboard",
      icon: faChartPie,
    },
    { href: "/user", label: "Employee", icon: faUsersCog },
    {
      href: `/attendence?attendence_date=${date}`,
      label: "Attendence",
      icon: faUsers,
    },
    {
      label: "Calendar",
      icon: faCalendar,
      children: [
        { href: "/holiday-calander", label: "Add Holiday", icon: faPlus },
        { href: "/calander", label: "Calendar", icon: faCalendar },
      ],
    },
    { href: "/leave-approval", label: "Leave Approval", icon: faTicket },
    { href: "/announcement", label: "Announcement", icon: faNoteSticky }
  ];

  return (
    <aside
      className={`${
        isCollapsed ? "w-14" : "w-64"
      } h-full bg-black/10 transition-all duration-300 ease-in-out relative`}
    >
      {/* Collapse Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-2.5 top-0 w-6 h-6 flex justify-center items-center hover:bg-blue-300 rounded-full transition cursor-pointer focus:outline-none bg-gray-200"
      >
        {isCollapsed ? (
          <FontAwesomeIcon icon={faArrowRight} />
        ) : (
          <FontAwesomeIcon icon={faArrowLeft} />
        )}
      </button>

      {/* Nav */}
      <nav className="mt-4">
        <ul className="space-y-1">
          {sidebarItems.map((item) =>
            item.children ? (
              <li key={item.label}>
                {/* Parent Button */}
                <button
                  onClick={() =>
                    setOpenMenu(openMenu === item.label ? null : item.label)
                  }
                  className="flex items-center gap-3 px-4 py-2 w-full hover:bg-blue-200 rounded-md transition"
                >
                  <FontAwesomeIcon icon={item.icon} />
                  {!isCollapsed && <span>{item.label}</span>}

                  {!isCollapsed && (
                    <FontAwesomeIcon
                      icon={
                        openMenu === item.label ? faChevronUp : faChevronDown
                      }
                      className="ml-auto text-sm"
                    />
                  )}
                </button>

                {/* Sub Menu */}
                {openMenu === item.label && !isCollapsed && (
                  <ul className="ml-8 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <SidebarItem
                        key={child.href}
                        href={child.href}
                        label={child.label}
                        isCollapsed={false}
                        icon={child.icon}
                      />
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <SidebarItem
                key={item.href}
                href={item.href}
                label={item.label}
                isCollapsed={isCollapsed}
                icon={item.icon}
              />
            ),
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
