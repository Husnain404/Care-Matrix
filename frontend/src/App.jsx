/* eslint-disable no-unused-vars */
import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Login from './pages/Login';
import Lab from './pages/Lab';
import LabAdmin from './pages/LabAdmin';
import Lab_Tests from './pages/Lab_Tests';
import Lab_RMaker from './pages/Lab_RMaker'
import PatientsList from './pages/Patientslist';
import About from './pages/About';
import Footer from './components/Footer';
import TestCreationForm from './pages/testadd';
import Registeropd from './pages/Registeropd';
import Labpatients from './pages/Labpatients';
import Adddoctor from './pages/Add_doctor';
import TestList from './pages/testlist';
import OPD from "./pages/opd";
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext.jsx';
import OPDList from './pages/opdlist';


const App = () => {
  const location = useLocation();

  // Check if the current path is the login page
  const isLoginPage = location.pathname === '/Login';

  return (
    <AuthProvider>


      <div className="mx-4 sm:mx-[10%]">
        {!isLoginPage && <Navbar />}


        {/* Define Routes */}
        <Routes>
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route path="/" element={
            <ProtectedRoute allowedRoles={['lab_technician', 'admin', 'receptionist']}>
              <Home />
            </ProtectedRoute>
          } />


          <Route path="/Registration" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <Registration />
            </ProtectedRoute>
          } />


          <Route path="/Login" element={<Login />} />
          <Route path="/Lab" element={<Lab />} />



          <Route path="/LabAdmin" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <LabAdmin />
            </ProtectedRoute>
          } />


          <Route path="/Lab_Tests" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <Lab_Tests />
            </ProtectedRoute>
          } />

          <Route path="/Lab_RMaker" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <Lab_RMaker />
            </ProtectedRoute>
          } />

          <Route path="/Patientslist" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <PatientsList />
            </ProtectedRoute>
          } />

          <Route path="/OPDList" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <OPDList />
            </ProtectedRoute>
          } />
          <Route path="/TestCreationForm" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <TestCreationForm />
            </ProtectedRoute>
          } />

          <Route path="/TestList" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <TestList />
            </ProtectedRoute>
          } />

          <Route path="/OPD" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <OPD />
            </ProtectedRoute>
          } />
          <Route path="/About" element={<About />} />

          <Route path="/Adddoctor" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <Adddoctor />
            </ProtectedRoute>
          } />
          <Route path="/Labpatients" element={
            <ProtectedRoute allowedRoles={['admin', 'lab_technician']}>
              <Labpatients />
            </ProtectedRoute>
          } />
          <Route path="/Registeropd" element={
            <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
              <Registeropd />
            </ProtectedRoute>
          } />
        </Routes>
        {!isLoginPage && <Footer />}
      </div>

    </AuthProvider>
  );
};

export default App;
