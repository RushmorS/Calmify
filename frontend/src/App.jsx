import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// --- CÁC TRANG CƠ BẢN ---
import Loading from "./pages/Loading";
import Home from "./pages/Home";
import ChatAI from "./pages/ChatAI";

// --- AUTH ---
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPage from "./pages/auth/ForgotPage";
import ResetPassword from "./pages/auth/ResetPassword";
import OTPPage from "./pages/auth/OTPPage";

// --- TEST ---
import Category from "./pages/test/Category";
import TestPage from "./pages/test/TestPage";
import ResultPHQ9 from "./pages/test-PHQ9/ResultPHQ9"; // 🔥 THÊM DÒNG NÀY

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Loading />} />
        <Route path="/home" element={<Home />} />
        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot" element={<ForgotPage />} />
        <Route path="/verify-otp" element={<OTPPage />} />
        <Route path="/reset" element={<ResetPassword />} />
        {/* Chat AI */}
        <Route path="/chat" element={<ChatAI />} />
        {/* Test */}
        <Route path="/category" element={<Category />} />
        <Route path="/test/:id" element={<TestPage />} />
        {/* 🔥 ROUTE KẾT QUẢ – QUAN TRỌNG */}
        <Route path="/result/:id" element={<ResultPHQ9 />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        pauseOnHover
        theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;
