import { Routes, Route, Navigate } from "react-router-dom";

function DashboardPage() {
  return (
    <main>
      <h1>CV Builder</h1>
      <p>Welcome to your resume dashboard.</p>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
    </main>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />

      <Route path="/dashboard" element={<Navigate to="/" replace />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;