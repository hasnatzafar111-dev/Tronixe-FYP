import React from "react";
import { useDispatch, useSelector } from "react-redux";
import avatar from "../assets/avatar.jpg";
import { Menu, ChevronRight } from "lucide-react";
import { toggleNavbar } from "../store/slices/extraSlice";
import { toggleComponent } from "../store/slices/extraSlice";

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const { openedComponent } = useSelector((state) => state.extra);
  const dispatch = useDispatch();

  return (
    <>
      <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">{user?.name || "Admin"}</span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-800">{openedComponent}</span>
        </div>
        <div className="flex gap-3 items-center">
          <Menu
            className="block md:hidden cursor-pointer text-gray-600 hover:text-gray-800 transition-colors"
            onClick={() => dispatch(toggleNavbar())}
          />
          <div 
            className="relative group cursor-pointer"
            onClick={() => dispatch(toggleComponent("Profile"))}
          >
            <img
              src={user?.avatar?.url || avatar}
              alt={user?.name || "Profile"}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md hover:shadow-lg transition-all"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
