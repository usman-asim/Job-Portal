import React from "react";
import Navbar from "./components/shared/Navbar";

import { Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Home from "./components/Home";
import Job from "./components/Job";
import Browse from "./components/Browse";
import Profile from "./components/shared/Profile";
import Detail from "./components/shared/Detail";
import Companies from "./components/Admin/Companies";
import Admin_Jobs from "./components/Admin/Admin_Jobs";
import Company_create from "./components/Admin/Company_create";
import Company_setup from "./components/Admin/Company_setup";
import Admin_Job_post from "./components/Admin/Admin_Job_post";
import Admin_job_jetup from "./components/Admin/Admin_job_jetup";
import Applicants from "./components/Admin/Applicants";
import ProtectedRoute from "./components/Admin/Protectedroute";
// import { Home } from 'lucide-react'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Job" element={<Job />} />
        <Route path="/Browse" element={<Browse />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Detail/:id" element={<Detail />} />
        <Route path="/Companies" element={<Companies />} />
        <Route path="/Admin/Jobs" element={<Admin_Jobs />} />
        <Route path="/Admin/company/create" element={<Company_create />} />
        <Route path="/Admin/company/:id" element={<Company_setup />} />
        <Route path="/Admin/job/post" element={<ProtectedRoute>  <Admin_Job_post /></ProtectedRoute> } />
        <Route path="/Admin/job/:id" element={<ProtectedRoute>  <Admin_job_jetup /></ProtectedRoute>} />
        <Route path="/admin/jobs/:id/applicants" element={ <Applicants />} />
      </Routes>
      {/* <Navbar/> */}
    </div>
  );
};

export default App;
