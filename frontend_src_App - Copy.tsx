import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./firebase/auth";
import BrowsePapers from "./components/Papers/BrowsePapers";
import TakePaper from "./components/Papers/TakePaper";
import ProgressDashboard from "./components/Progress/ProgressDashboard";
import AdminPanel from "./components/Admin/AdminPanel";
import Login from "./components/Auth/Login";
import SignUp from "./components/Auth/SignUp";
import Navbar from "./components/UI/Navbar";

const PrivateRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={<PrivateRoute><BrowsePapers /></PrivateRoute>} />
        <Route path="/take/:paperId" element={<PrivateRoute><TakePaper /></PrivateRoute>} />
        <Route path="/progress" element={<PrivateRoute><ProgressDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute><AdminPanel /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}