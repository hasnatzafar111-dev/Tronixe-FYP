import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Package,
  Users,
  User,
  LogOut,
  MoveLeft,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";
import { toggleComponent, toggleNavbar } from "../store/slices/extraSlice";

const SideBar = () => {
  const [activeLink, setActiveLink] = useState(0);
  const links = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      title: "Dashboard"
    },
    {
      icon: <ListOrdered className="w-5 h-5" />,
      title: "Orders"
    },
    {
      icon: <Package className="w-5 h-5" />,
      title: "Products"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Users"
    },
    {
      icon: <User className="w-5 h-5" />,
      title: "Profile"
    },
  ];

  const { isNavbarOpened, openedComponent } = useSelector((state) => state.extra);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  useEffect(() => {
    const index = links.findIndex(link => link.title === openedComponent);
    if (index !== -1) {
      setActiveLink(index);
    }
  }, [openedComponent]);

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <aside
        className={`${
          isNavbarOpened ? "left-[10px]" : "-left-full"
        } fixed top-[10px] w-64 h-[97.5%] rounded-2xl bg-white z-50 transition-all duration-300 shadow-2xl p-5 flex flex-col justify-between md:left-[10px] border border-gray-100`}
      >
        <nav className="space-y-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Admin Panel
            </h2>
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => dispatch(toggleNavbar())}
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="space-y-2">
            {links.map((link, index) => {
              return (
                <button
                  onClick={() => {
                    setActiveLink(index);
                    dispatch(toggleComponent(link.title));
                  }}
                  key={index}
                  className={`${
                    activeLink === index
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                      : "text-gray-700 hover:bg-gray-100"
                  } w-full transition-all duration-300 rounded-xl cursor-pointer px-4 py-3 flex items-center gap-3 font-medium`}
                >
                  {link.icon}
                  {link.title}
                </button>
              );
            })}
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl cursor-pointer flex items-center justify-center gap-2 px-4 py-3 font-medium shadow-lg shadow-red-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/40"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>
    </>
  );
};

export default SideBar;
