import React from "react";
import { Avatar, Button, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/AppLogo.png";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const storedUser = localStorage.getItem("User");
  const user = storedUser ? JSON.parse(storedUser) : {};
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between py-4 px-11 bg-white shadow">
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          <img
            src={Logo}
            alt="Logo"
            className="h-[50px] w-auto max-w-[160px] object-contain"
            style={{ objectFit: "contain" }}
          />
          <Typography variant="h5" className="text-gray-800 font-semibold">
            Tv Shows / Movies
          </Typography>
        </div>
        <div className="flex items-center gap-3">
          <Typography variant="body1">{user.name}</Typography>
          <Avatar className="bg-blue-600 text-white">
            {user.name.charAt(0).toUpperCase()}
          </Avatar>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Page */}
      <main className="p-6">{children}</main>
    </div>
  );
};

export default Layout;
