import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavTabs from "./components/NavTabs";
import About from "./pages/About";
import Counters from "./pages/Counters";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import LoginRedux from "./pages/LoginRedux";
import LoginReduxSuccess from "./pages/LoginReduxSuccess";
import LoginFormik from "./pages/LoginFormik";
import LoginFormikSuccess from "./pages/LoginFormikSuccess";
import GetActivitySaga from "./pages/GetActivitySaga";


export default function App() {
  return (
    <BrowserRouter>
      <NavTabs />
      <Routes>
        <Route path="/" element={<></>} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/login-redux" element={<LoginRedux />} /> 
        <Route path="/login-redux/success" element={<LoginReduxSuccess />} />
        <Route path="/login-formik" element={<LoginFormik />} /> 
        <Route path="/login-formik/success" element={<LoginFormikSuccess />} />
        <Route path="/get-activity-saga" element={<GetActivitySaga />} />
        <Route path="/about" element={<About />} />
        <Route path="/counters" element={<Counters />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}