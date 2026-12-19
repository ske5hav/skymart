import React from "react";
import { Navigate, Outlet } from "react-router";

const ProtectedES = () => {

  const user = localStorage.getItem("currentUser");

  if (!user) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default ProtectedES;