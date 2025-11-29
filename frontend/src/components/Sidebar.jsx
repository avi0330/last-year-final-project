import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  BarChart2,
  FileText,
  HelpCircle,
  UserCheck,
  ChartBarStacked,
  BedDouble,
  Package,
  UserRound,
  ChevronDown,
  ChevronUp,
  ListChecks,
  Bell,
  Warehouse,
  Book,
  LogOut,
} from "lucide-react";
import logoImage from "../components/Banquet/assets/hawana png11.png";

const Sidebar = () => {
  const [openDropdowns, setOpenDropdowns] = useState(new Set());
  const { isSidebarOpen, closeSidebar } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    setUserRole(role ? role.toUpperCase() : "");
  }, []);

  const toggleDropdown = (label) => {
    setOpenDropdowns((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(label)) newSet.delete(label);
      else newSet.add(label);
      return newSet;
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Navigation Items (same as your working code)
  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: ChartBarStacked, label: "Easy Dashboard", path: "/easy-dashboard" },

    {
      icon: Book,
      label: "Booking",
      path: "/booking",
    },

    {
      icon: BedDouble,
      label: "Room Management",
      isDropdown: true,
      children: [
        { label: "Room List", path: "/rooms", icon: BedDouble },
        { label: "Room Categories", path: "/room-categories", icon: FileText },
        { label: "Room Status", path: "/room-status", icon: BarChart2 },
      ],
    },

    { icon: Warehouse, label: "Inventory", path: "/inventory" },

    {
      icon: UserRound,
      label: "Banquet",
      isDropdown: true,
      children: [
        { label: "Calendar", path: "/banquet/calendar", icon: FileText },
        { label: "List Bookings", path: "/banquet/list-booking", icon: Package },
        {
          label: "Menu & Plans",
          path: "/banquet/menu-plan-manager",
          icon: FileText,
        },
      ],
    },

    { icon: Users, label: "All Users", path: "/users" },
  ];

  // Bottom Items – Settings removed
  const bottomNavItems = [
    { icon: HelpCircle, label: "Help & Support", path: "/help" },
  ];

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 bg-[#1f2937] text-[#c2ab65] w-full sm:w-64 max-w-xs transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:relative md:translate-x-0 z-30 flex flex-col h-screen overflow-y-auto`}
      >
        <div className="flex items-center justify-between md:justify-center p-2">
          <img src={logoImage} alt="Logo" className="h-20 sm:h-24" />
          <button
            onClick={closeSidebar}
            className="md:hidden p-2 text-[#c2ab65] hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="text-center mt-2 font-bold text-lg">{userRole}</div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item, index) => (
            <div key={index}>
              {item.isDropdown ? (
                <>
                  <button
                    onClick={() => toggleDropdown(item.label)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-lg"
                  >
                    <div className="flex items-center">
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </div>
                    {openDropdowns.has(item.label) ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </button>

                  {openDropdowns.has(item.label) && (
                    <div className="ml-8 mt-1 space-y-1">
                      {item.children.map((sub, i) => (
                        <Link
                          key={i}
                          to={sub.path}
                          onClick={() =>
                            window.innerWidth < 768 && closeSidebar()
                          }
                          className={`flex items-center px-4 py-2 rounded-lg ${
                            location.pathname === sub.path
                              ? "bg-[#c2ab65] text-black"
                              : ""
                          }`}
                        >
                          <sub.icon className="w-4 h-4 mr-2" />
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  onClick={() => window.innerWidth < 768 && closeSidebar()}
                  className={`flex items-center px-4 py-2 rounded-lg ${
                    location.pathname === item.path
                      ? "bg-[#c2ab65] text-black"
                      : ""
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t">
          {bottomNavItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => window.innerWidth < 768 && closeSidebar()}
              className="flex items-center px-4 py-2 rounded-lg"
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-2 rounded-lg mt-2 w-full text-left"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
