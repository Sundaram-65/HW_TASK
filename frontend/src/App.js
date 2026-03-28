// App.js - Main app with routing
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import UserDataPage from './pages/UserDataPage';
import TeacherDataPage from './pages/TeacherDataPage';
import CreateTeacherPage from './pages/CreateTeacherPage';
import Navbar from './components/Navbar';

// PrivateRoute: redirect to login if no token
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/create-teacher" element={<CreateTeacherPage />} />
        <Route path="/user-data" element={<PrivateRoute><UserDataPage /></PrivateRoute>} />
        <Route path="/teacher-data" element={<PrivateRoute><TeacherDataPage /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
