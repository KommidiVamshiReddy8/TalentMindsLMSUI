import React, { useEffect, useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
// removed LearnerSidebar import since sidebar will no longer be displayed
import QuickNav from "../components/QuickNav/QuickNav.jsx";

export default function LearnerLayout() {
  const navigate = useNavigate();
  const [learner, setLearner] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learner")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!learner) navigate("/login");
  }, [learner, navigate]);

  function handleLogout() {
    localStorage.removeItem("learner");
    navigate("/"); // redirect to main home page after logout
  }

  // quick/popover state only (sidebar removed)
  const [quickOpen, setQuickOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth > 900);

  useEffect(() => {
    function onResize() { setIsDesktop(window.innerWidth > 900); }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1, gap: 20, padding: "20px", maxWidth: 1250, margin: "0 auto", width: "100%" }}>
        <aside style={{ width: 240, minWidth: 180, borderRadius: 8, padding: 16, background: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
          <div style={{ fontWeight: 800, marginBottom: 12 }}>My Learning</div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <NavLink to="/dashboard" end style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a", fontWeight: isActive ? 700 : 500 })}>Overview</NavLink>
            <NavLink to="/dashboard/my-courses" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>My Courses</NavLink>
            <NavLink to="/dashboard/assignments" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>Assignments</NavLink>
            <NavLink to="/dashboard/discussions" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>Discussions</NavLink>
            <NavLink to="/dashboard/notifications" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>Notifications</NavLink>
            <NavLink to="/dashboard/profile" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>Profile</NavLink>
            <NavLink to="/dashboard/settings" style={({ isActive }) => ({ color: isActive ? "#2563eb" : "#0f172a" })}>Settings</NavLink>
          </nav>
        </aside>

        <main style={{ flex: 1, minHeight: 0 }}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
