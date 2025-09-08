import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const AuthGuard = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  return children;
};
