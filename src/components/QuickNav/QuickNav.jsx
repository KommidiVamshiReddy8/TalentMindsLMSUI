import React, { useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  MessageSquare,
  BarChart3,
  Bell,
  User,
  Settings,
  LogOut,
  ShoppingCart,
  Heart,
} from "lucide-react";
import { useAppState } from "../../context/AppContext";

export default function QuickNav({ open, onClose = () => {}, onLogout = () => {}, anchor = "right" }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const appState = useAppState(); // will be null if provider missing

  // guard
  if (!appState) {
    // render minimal UI or nothing until provider exists
    return null;
  }

  const {
    unreadMessages,
    unreadNotifications,
  } = appState; // get live counts

  useEffect(() => {
    if (!open) return;
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, onClose]);

  if (!open) return null;

  const Item = ({ to, Icon, label, hint }) => (
    <NavLink
      to={to}
      className="qv-item"
      onClick={() => {
        onClose();
        // NavLink will handle navigation; ensure focus/scroll resets
      }}
    >
      <div className="qv-icon"><Icon size={16} /></div>
      <div className="qv-label">
        <div className="qv-title">{label}</div>
        {hint && <div className="qv-hint">{hint}</div>}
      </div>
    </NavLink>
  );

  return (
    <div ref={ref} className={`qv-pop ${anchor === "left" ? "anchor-left" : "anchor-right"}`} role="dialog" aria-label="Profile menu">
      <div className="qv-head">
        <div className="qv-avatar">{(localStorage.getItem("learner") ? (JSON.parse(localStorage.getItem("learner")).firstName || "U").slice(0,1).toUpperCase() : "U")}</div>
        <div className="qv-meta">
          <div className="qv-name">{(localStorage.getItem("learner") && JSON.parse(localStorage.getItem("learner")).firstName) || "Learner Name"}</div>
          <div className="qv-email">{(localStorage.getItem("learner") && JSON.parse(localStorage.getItem("learner")).email) || "you@domain.com"}</div>
        </div>
      </div>

      <nav className="qv-body">
        <Item to="/dashboard" Icon={LayoutDashboard} label="Overview" />
        <Item to="/dashboard/my-courses" Icon={BookOpen} label="My Courses" />
        <Item to="/dashboard/my-cart" Icon={ShoppingCart} label="My cart" />
        <div className="qv-sep" />
        <Item to="/dashboard/assignments" Icon={ClipboardList} label="Assignments" />
        <Item to="/dashboard/discussions" Icon={MessageSquare} label="Discussions" />
        <Item to="/dashboard/grades" Icon={BarChart3} label="Progress / Grades" />
        <div className="qv-sep" />
        <Item to="/dashboard/notifications" Icon={Bell} label="Notifications" hint={unreadNotifications ? `${unreadNotifications} new` : null} />
        <Item to="/dashboard/messages" Icon={MessageSquare} label="Messages" hint={unreadMessages ? `${unreadMessages} unread` : null} />
        <div className="qv-sep" />
        <Item to="/dashboard/profile" Icon={User} label="Profile" />
        <Item to="/dashboard/settings" Icon={Settings} label="Settings" />
      </nav>

      <div className="qv-foot">
        <button
          className="qv-logout"
          onClick={() => {
            onClose();
            onLogout();
            navigate("/"); // go to main home page on logout
          }}
        >
          <LogOut size={14} /> <span>Logout</span>
        </button>

        {/* wishlist quick action — navigates to dashboard wishlist */}
        <button
          className="qv-wishlist"
          onClick={() => {
            onClose();
            navigate("/dashboard/wishlist");
          }}
          aria-label="Wishlist"
        >
          <Heart size={14} /> <span>Wishlist</span>
        </button>
      </div>

      <style>{`
        .qv-pop{
          position:fixed;
          top: 72px;
          width: 300px;
          background:#fff;
          color:#0f172a;
          border-radius:8px;
          box-shadow: 0 14px 40px rgba(12,24,40,0.12);
          border: 1px solid rgba(15,23,42,0.06);
          z-index:1200;
          overflow: hidden;
          font-family: Inter, system-ui, Arial;
          display: flex;
          flex-direction: column;
          max-height: calc(100vh - 96px);
        }
        .qv-pop.anchor-right { right: 18px; transform-origin: top right; }
        .qv-pop.anchor-left  { left: calc(18px + var(--sidebar-width,220px) + 8px); transform-origin: top left; }
        @media (max-width:900px) { .qv-pop.anchor-left { left: 12px; right: 12px; width: auto; } }

        .qv-head{ display:flex; gap:12px; align-items:center; padding:14px; border-bottom:1px solid rgba(15,23,42,0.03); flex: 0 0 auto; }
        .qv-avatar{ width:48px; height:48px; border-radius:24px; background:#2563eb; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.05rem; }
        .qv-name{ font-weight:800; }
        .qv-email{ font-size:0.85rem; color:#475569; margin-top:4px; }

        .qv-body{ display:flex; flex-direction:column; padding:8px; gap:6px; overflow:auto; flex: 1 1 auto; }
        .qv-item{ display:flex; gap:10px; align-items:flex-start; padding:8px 10px; border-radius:8px; text-decoration:none; color:inherit; transition:background .12s; }
        .qv-item:hover{ background: rgba(6,182,212,0.04); }
        .qv-icon{ color:#0ea5a7; flex:0 0 22px; display:flex; align-items:center; }
        .qv-title{ font-weight:700; }
        .qv-hint{ font-size:0.82rem; color:#64748b; margin-top:4px; }

        .qv-sep{ height:1px; background: rgba(15,23,42,0.03); margin:6px 4px; border-radius:4px; }

        .qv-foot{ display:flex; justify-content:space-between; gap:8px; padding:10px; border-top:1px solid rgba(15,23,42,0.03); align-items:center; flex: 0 0 auto; background: linear-gradient(180deg, rgba(255,255,255,0.0), rgba(255,255,255,0.02)); }
        .qv-logout{ display:inline-flex; gap:8px; align-items:center; padding:8px 10px; background:transparent; border: 1px solid rgba(15,23,42,0.06); border-radius:8px; cursor:pointer; font-weight:800; color:#ef4444; }
        .qv-wishlist{ display:inline-flex; gap:8px; align-items:center; padding:8px 10px; background:transparent; border: 1px solid rgba(15,23,42,0.06); border-radius:8px; cursor:pointer; font-weight:700; color:#0f172a; }
        .qv-body::-webkit-scrollbar{ width:8px; }
        .qv-body::-webkit-scrollbar-thumb{ background: rgba(15,23,42,0.06); border-radius:8px; }
      `}</style>
    </div>
  );
}