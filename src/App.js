import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { CourseProvider, useCourseContext } from "./context/CourseContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import MySchedule from "./pages/MySchedule";
import AdminDashboard from "./pages/AdminDashboard";
import AddCourse from "./pages/AddCourse";

import "./styles.css";

/* ============================= */
/* Notification Component */
/* ============================= */

const Notification = () => {
  const { notification } = useCourseContext();

  if (!notification?.show) return null;

  return (
    <div className={`notification ${notification.type}`}>
      {notification.message}
    </div>
  );
};

/* ============================= */
/* Protected Route */
/* ============================= */

const ProtectedRoute = ({ children, allowedRole }) => {
  const { userRole } = useCourseContext();

  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/* ============================= */
/* Main App Content */
/* ============================= */

function AppContent() {
  return (
    <Router>
      <div className="app-container">

        <Navbar />
        <Notification />

        <main className="content">
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            {/* Student Routes */}
            <Route
              path="/courses"
              element={
                <ProtectedRoute allowedRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/schedule"
              element={
                <ProtectedRoute allowedRole="student">
                  <MySchedule />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/add-course"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AddCourse />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/edit-course"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AddCourse />
                </ProtectedRoute>
              }
            />

            {/* Catch All Route */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

/* ============================= */
/* App Wrapper */
/* ============================= */

function App() {
  return (
    <CourseProvider>
      <AppContent />
    </CourseProvider>
  );
}

export default App;