import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./core/authContext.jsx";
import AppLayout from "./layout/AppLayout.jsx";
import LoginPage from "./layout/LoginPage.jsx";

const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const AreasPage = lazy(() => import("./pages/AreaPage.jsx"));
const MapPage = lazy(() => import("./pages/MapPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

function LoadingFallback() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default function App() {
  const auth = useAuth();

  if (!auth.isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <AppLayout>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route
            path="/areas"
            element={
              <RequireRoles roles={["2"]}>
                <AreasPage />
              </RequireRoles>
            }
          />
          <Route path="/map" element={<MapPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppLayout>
  );
}

function RequireRoles({ roles: requiredRoles, children }) {
  const { roles } = useAuth();

  if (
    !requiredRoles ||
    requiredRoles.length === 0 ||
    requiredRoles.some((r) => roles.includes(r))
  ) {
    return children;
  }

  return (
    <div className="p-3 text-danger">
      You do not have access to this page.
    </div>
  );
}
