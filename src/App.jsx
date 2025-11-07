// src/App.jsx

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Note: Ensure your component files use the .jsx extension for best practice.

import MainLayout from "./layouts/MainLayout";

/* ============ PUBLIC PAGES ============ */
// NOTE: Home, Partnerships, and Explore are good candidates to use the new components.
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Resources from "./pages/Resources";
import Business from "./pages/Business";
import Reviews from "./pages/Reviews";
import HireTalent from "./pages/HireTalent";
import Partnerships from "./pages/Partnerships"; // This is where GlobalPartnersShowcase belongs
import Scholarships from "./pages/Scholarships";
import FAQ from "./pages/FAQ";
import Support from "./pages/Support";
import BecomeMentorPage from "./pages/BecomeMentorPage";

/* ============ HERO BANNER SUB-PAGES ============ */
import ExplorePrograms from "./pages/HeroBannerSlider/ExplorePrograms";
import JoinNow from "./pages/HeroBannerSlider/JoinNow";
import LearnMore from "./pages/HeroBannerSlider/LearnMore";
import BrowseCourses from "./pages/HeroBannerSlider/BrowseCourses";
import BusinessSolutions from "./pages/HeroBannerSlider/BusinessSolutions";

/* ============ PROGRAM DETAILS ============ */
import FullStackProgramDetails from "./pages/ExploreProgramDetails/FullStackProgramDetails";
import DataScienceProgramDetails from "./pages/ExploreProgramDetails/DataScienceProgramDetails";
import CyberSecurityProgramDetails from "./pages/ExploreProgramDetails/CyberSecurityProgramDetails";
import CloudDevOpsProgramDetails from "./pages/ExploreProgramDetails/CloudDevOpsProgramDetails";

/* ============ COURSE RELATED ============ */
import CoursesPage from "./pages/CoursesPage";
import CourseDetail from "./pages/CourseDetail";

/* ============ CONTACT / AUTH / SUPPORT ============ */
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import OtpVerifyPage from "./pages/OtpVerifyPage";
import ForgotPasswordPage from "./pages/forgotPasswordFlow/ForgotPasswordPage";
import ResetOtpVerifyPage from "./pages/forgotPasswordFlow/ResetOtpVerifyPage";
import ResetPasswordPage from "./pages/forgotPasswordFlow/ResetPasswordPage";

/* ============ LEARNER DASHBOARD ============ */
import LearnerLayout from "./layouts/LearnerLayout";
import DashboardHome from "./modules/learner/pages/DashboardHome";
import MyCourses from "./modules/learner/pages/MyCourses";
import CourseDetails from "./modules/learner/pages/CourseDetails";
import Assignments from "./modules/learner/pages/Assignments";
import Discussions from "./modules/learner/pages/Discussions";
import Notifications from "./modules/learner/pages/Notifications";
import Grades from "./modules/learner/pages/Grades";
import MyProfile from "./modules/learner/pages/MyProfile";
import Settings from "./modules/learner/pages/Settings";
import MyCart from "./modules/learner/pages/MyCart";
/* ============ 404 PAGE ============ */
const NotFoundPage = () => (
  <div
    style={{
      textAlign: "center",
      padding: "120px 20px",
      background: "#f8fafc",
      minHeight: "70vh",
    }}
  >
    <h1 style={{ color: "#0b4da3", fontSize: "2.5rem", fontWeight: "800" }}>
      404 - Page Not Found
    </h1>
    <p style={{ color: "#475569", marginTop: "10px", fontSize: "1.1rem" }}>
      Oops! The page you’re looking for doesn’t exist or has been moved.
    </p>
  </div>
);

export default function App() {
  return (
    <>
      
      <Routes>
        {/* 🌐 Main Layout (Header + Public Pages) */}
        <Route element={<MainLayout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Core Pages */}
          <Route path="/explore" element={<Explore />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/business" element={<Business />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/hire" element={<HireTalent />} />
          <Route path="/become-mentor" element={<BecomeMentorPage />} />
          
          {/* Partnership Page: Integrate GlobalPartnersShowcase here */}
          <Route path="/partnerships" element={<Partnerships />} /> 
          
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/support" element={<Support />} />

          {/* Courses */}
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />

          {/* Contact + Auth */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/verify-otp" element={<OtpVerifyPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-otp-verify" element={<ResetOtpVerifyPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Hero Banner Actions */}
          <Route path="/explore-programs" element={<ExplorePrograms />} />
          <Route path="/join-learning-community" element={<JoinNow />} />
          <Route path="/learn-more-about-us" element={<LearnMore />} />
          <Route path="/browse-all-courses" element={<BrowseCourses />} />
          <Route path="/business-solutions" element={<BusinessSolutions />} />

          {/* Program Details */}
          <Route path="/programs/fullstack" element={<FullStackProgramDetails />} />
          <Route path="/programs/datascience" element={<DataScienceProgramDetails />} />
          <Route path="/programs/cybersecurity" element={<CyberSecurityProgramDetails />} />
          <Route path="/programs/cloud-devops" element={<CloudDevOpsProgramDetails />} />

          {/* Default redirect */}
          <Route path="/start" element={<Navigate to="/login" replace />} />
        </Route>

        {/* 🧑‍🎓 Learner Dashboard */}
        <Route path="/dashboard" element={<LearnerLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="course/:id" element={<CourseDetails />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="discussions" element={<Discussions />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="grades" element={<Grades />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="cart" element={<MyCart />} />
        </Route>

        {/* 🧭 404 - Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}