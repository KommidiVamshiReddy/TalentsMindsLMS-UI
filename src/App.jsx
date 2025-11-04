import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

/* ✅ Using your actual AppState file (not AppContext) */
import { AppStateProvider } from "./state/AppState.jsx";

/* Layout Components */
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

/* Main Components */
import Home from "./pages/Home.jsx";
import HeroBannerSlider from "./components/HeroBannerSlider.jsx";

/* Hero Banner Pages */
import ExplorePrograms from "./pages/HeroBannerSlider/ExplorePrograms.jsx";
import JoinNow from "./pages/HeroBannerSlider/JoinNow.jsx";
import LearnMore from "./pages/HeroBannerSlider/LearnMore.jsx";
import BrowseCourses from "./pages/HeroBannerSlider/BrowseCourses.jsx";
import BusinessSolutions from "./pages/HeroBannerSlider/BusinessSolutions.jsx";

/* Public Pages */
import CoursesPage from "./pages/CoursesPage.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import BecomeMentorPage from "./pages/BecomeMentorPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import OtpVerifyPage from "./pages/OtpVerifyPage.jsx";
import Explore from "./pages/Explore.jsx";

/* Forgot Password Flow */
import ForgotPasswordPage from "./pages/forgotPasswordFlow/ForgotPasswordPage.jsx";
import ResetOtpVerifyPage from "./pages/forgotPasswordFlow/ResetOtpVerifyPage.jsx";
import ResetPasswordPage from "./pages/forgotPasswordFlow/ResetPasswordPage.jsx";

/* Learner Dashboard */
import LearnerLayout from "./layouts/LearnerLayout.jsx";
import DashboardHome from "./pages/LearnerDashBoard/DashboardHome.jsx";
import MyCourses from "./pages/LearnerDashBoard/MyCourses.jsx";
import CourseDetails from "./pages/LearnerDashBoard/CourseDetails.jsx";
import Assignments from "./pages/LearnerDashBoard/Assignments.jsx";
import Discussions from "./pages/LearnerDashBoard/Discussions.jsx";
import Notifications from "./pages/LearnerDashBoard/Notifications.jsx";
import MyProfile from "./pages/LearnerDashBoard/MyProfile.jsx";
import Settings from "./pages/LearnerDashBoard/Settings.jsx";
import Grades from "./pages/LearnerDashBoard/Grades.jsx";

export default function App() {
  return (
    <AppStateProvider>
      <ScrollToTop />
      <div className="content-area">
        <Routes>
          {/* 🏠 Home (with Hero Banner) */}
          <Route
            path="/"
            element={
              <>
                <Header />
                <HeroBannerSlider />
                {/* <Home /> */}
                <Footer />
              </>
            }
          />

          {/* 📚 Public Pages */}
          <Route
            path="/courses"
            element={
              <>
                <Header />
                <CoursesPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/courses/:slug"
            element={
              <>
                <Header />
                <CourseDetail />
                <Footer />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Header />
                <ContactPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/become-mentor"
            element={
              <>
                <Header />
                <BecomeMentorPage />
                <Footer />
              </>
            }
          />

          {/* 🔑 Auth Pages */}
          <Route
            path="/login"
            element={
              <>
                <Header />
                <LoginPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/signup"
            element={
              <>
                <Header />
                <SignupPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/verify-otp"
            element={
              <>
                <Header />
                <OtpVerifyPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <>
                <Header />
                <ForgotPasswordPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/reset-otp-verify"
            element={
              <>
                <Header />
                <ResetOtpVerifyPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/reset-password"
            element={
              <>
                <Header />
                <ResetPasswordPage />
                <Footer />
              </>
            }
          />

          {/* 🎓 Learner Dashboard (no Header/Footer) */}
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
          </Route>

          {/* 🌟 Hero Banner Related Pages */}
          <Route
            path="/explore-programs"
            element={
              <>
                <Header />
                <ExplorePrograms />
                <Footer />
              </>
            }
          />
          <Route
            path="/join-learning-community"
            element={
              <>
                <Header />
                <JoinNow />
                <Footer />
              </>
            }
          />
          <Route
            path="/learn-more-about-us"
            element={
              <>
                <Header />
                <LearnMore />
                <Footer />
              </>
            }
          />
          <Route
            path="/browse-all-courses"
            element={
              <>
                <Header />
                <BrowseCourses />
                <Footer />
              </>
            }
          />
          <Route
            path="/business-solutions"
            element={
              <>
                <Header />
                <BusinessSolutions />
                <Footer />
              </>
            }
          />

          {/* 🌍 Explore Page */}
          <Route
            path="/explore"
            element={
              <>
                <Header />
                <Explore />
                <Footer />
              </>
            }
          />

          {/* 🧭 Redirects & Fallbacks */}
          <Route path="/start" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <style>{`
          :root {
            --brand-blue: #2563eb;
            --muted: #e6eef9;
            --bg: #fff;
          }

          :where(html, body, #root) { 
            box-sizing: border-box; 
            margin: 0; 
            padding: 0;
          }
        `}</style>
      </div>
    </AppStateProvider>
  );
}
