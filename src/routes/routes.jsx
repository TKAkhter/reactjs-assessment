import React, { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthGuard } from "../../middleware/authGuard";

const Login = lazy(() => import("../../pages/Login"));
const Dashboard = lazy(() => import("../../pages/Dashboard"));
const ProjectDetails = lazy(() => import("../../pages/ProjectDetails"));
const Analytics = lazy(() => import("../../pages/Analytics"));

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <AuthGuard>
            <Dashboard />
          </AuthGuard>
        }
      />
      <Route
        path="/project/:id"
        element={
          <AuthGuard>
            <ProjectDetails />
          </AuthGuard>
        }
      />
      <Route
        path="/analytics"
        element={
          <AuthGuard>
            <Analytics />
          </AuthGuard>
        }
      />
    </Routes>
  );
};
