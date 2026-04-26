/*
  ANSWER Q1:
  1. What is the key difference between MPA and SPA in terms of page loading?
  2. Why does React NOT reload the entire page when using BrowserRouter + Link?
  3. What problem does react-router solve that plain React cannot handle alone?
*/

import { Routes, Route } from "react-router";
import { HomePage } from "./pages/Home";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { DashboardUsers } from "./pages/dashboard/DashboardUsers";
import { DashboardReports } from "./pages/dashboard/DashboardReports";
import { DashboardSettings } from "./pages/dashboard/DashboardSettings";
import { DashboardLayout } from "./pages/layouts/DashboardLayout";
import { UserDetail } from "./pages/dashboard/UserDetail";
import { ReportDetail } from "./pages/dashboard/ReportDetail";
import { FilesPage } from "./pages/Files";
import { NotFoundPage } from "./pages/NotFound";
import { MainLayout } from "./pages/layouts/MainLayout";
import { LoginPage } from "./pages/LoginPage";

const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<DashboardUsers />} />
          <Route path="users/:userId" element={<UserDetail />} />
          <Route path="reports" element={<DashboardReports />} />
          <Route path="reports/:year/:month" element={<ReportDetail />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/files/*" element={<FilesPage />} />
        <Route path="/*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
