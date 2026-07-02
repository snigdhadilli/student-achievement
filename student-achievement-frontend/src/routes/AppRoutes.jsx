import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import RoleSelection from "../pages/RoleSelection";

import ProtectedRoute from "../components/ProtectedRoute";
import NotFoundPage from "../pages/NotFoundPage";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminAddAchievement from "../pages/admin/AdminAddAchievement";
import AdminManageStudents from "../pages/admin/AdminManageStudents";
import AdminReports from "../pages/admin/AdminReports";
import AdminEvents from "../pages/admin/AdminEvents";
import AdminParticipation from "../pages/admin/AdminParticipation";
import AdminCertificates from "../pages/admin/AdminCertificates";

// Student Pages
import StudentDashboard from "../pages/student/StudentDashboard";
import StudentAchievements from "../pages/student/StudentAchievements";
import StudentProfile from "../pages/student/StudentProfile";
import StudentParticipation from "../pages/student/StudentParticipation";
import StudentCertificates from "../pages/student/StudentCertificates";
import StudentPortfolio from "../pages/student/StudentPortfolio";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<RoleSelection />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/admin/add-achievement" element={
          <ProtectedRoute allowedRole="admin">
            <AdminAddAchievement />
          </ProtectedRoute>
        } />

        <Route path="/admin/manage-students" element={
          <ProtectedRoute allowedRole="admin">
            <AdminManageStudents />
          </ProtectedRoute>
        } />

        <Route path="/admin/reports" element={
          <ProtectedRoute allowedRole="admin">
            <AdminReports />
          </ProtectedRoute>
        } />

        <Route path="/admin/events" element={
          <ProtectedRoute allowedRole="admin">
            <AdminEvents />
          </ProtectedRoute>
        } />

        <Route path="/admin/participation" element={
          <ProtectedRoute allowedRole="admin">
            <AdminParticipation />
          </ProtectedRoute>
        } />

        <Route path="/admin/certificates" element={
          <ProtectedRoute allowedRole="admin">
            <AdminCertificates />
          </ProtectedRoute>
        } />

        {/* ================= STUDENT ROUTES ================= */}
        <Route path="/student/dashboard" element={
          <ProtectedRoute allowedRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        } />

        <Route path="/student/achievements" element={
          <ProtectedRoute allowedRole="student">
            <StudentAchievements />
          </ProtectedRoute>
        } />

        <Route path="/student/profile" element={
          <ProtectedRoute allowedRole="student">
            <StudentProfile />
          </ProtectedRoute>
        } />

        <Route path="/student/participation" element={
          <ProtectedRoute allowedRole="student">
            <StudentParticipation />
          </ProtectedRoute>
        } />

        <Route path="/student/certificates" element={
          <ProtectedRoute allowedRole="student">
            <StudentCertificates />
          </ProtectedRoute>
        } />

        <Route path="/student/portfolio" element={
          <ProtectedRoute allowedRole="student">
            <StudentPortfolio />
          </ProtectedRoute>
        } />

        {/* ================= 404 ================= */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;