import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";  

const Layout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebar, setSidebar] = useState(false);
  const {user} = useUser()

  return user ? (
    <div className="flex h-dvh flex-col">
      {/* Navbar */}
      <nav className="w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-200">
        <img src={assets.logo} alt="logo" onClick={() => navigate("/")} className="h-10 cursor-pointer w-32 sm:w-44" />
        {sidebar ? (
          <X onClick={() => setSidebar(false)} className="w-6 h-6 text-gray-600 sm:hidden" />
        ) : (
          <Menu onClick={() => setSidebar(true)} className="w-6 h-6 text-gray-600 sm:hidden" />
        )}
      </nav>

      {/* Main content: Sidebar + Outlet */}
      <div className="flex min-h-0 flex-1">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <main key={pathname} className="min-w-0 flex-1 overflow-y-auto bg-[#F4F7FB] p-4">
          <Outlet />
        </main>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen">
      <SignIn />
    </div>
  )
}

export default Layout;
