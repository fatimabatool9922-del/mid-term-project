import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Analytics from "../pages/Analytics";
import Traffic from "../pages/Traffic";
import Services from "../pages/Services";
import Weather from "../pages/Weather";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";
import MainLayout from "../layouts/MainLayout";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/services" element={<Loadshedding />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}