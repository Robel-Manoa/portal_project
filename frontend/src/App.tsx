import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { HRDashboard } from './pages/HRDashboard';
import { DepartmentDashboard } from './pages/DepartmentDashboard';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { Announcements } from './pages/Announcements';
import { Feedback } from './pages/Feedback';
import { Departments } from './pages/Departments';
import { UserContext, UserProfile } from './auth/AuthProvider';

const App = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  return (
    <BrowserRouter>
      <UserContext.Provider value={{ user, setUser }}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/hr" element={user ? <HRDashboard /> : <Navigate to="/login" />} />
          <Route path="/department" element={user ? <DepartmentDashboard /> : <Navigate to="/login" />} />
          <Route path="/employee" element={user ? <EmployeeDashboard /> : <Navigate to="/login" />} />
          <Route path="/announcements" element={user ? <Announcements /> : <Navigate to="/login" />} />
          <Route path="/feedback" element={user ? <Feedback /> : <Navigate to="/login" />} />
          <Route path="/departments" element={user ? <Departments /> : <Navigate to="/login" />} />
          <Route path="/" element={user ? <Navigate to={`/${user.role.key === 'hr_admin' ? 'hr' : user.role.key === 'department_admin' ? 'department' : 'employee'}`} /> : <Navigate to="/login" />} />
        </Routes>
      </UserContext.Provider>
    </BrowserRouter>
  );
};

export default App;
