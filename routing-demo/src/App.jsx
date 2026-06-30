import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import UserDetails from './pages/UserDetails';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      {/* Route definition tree */}
      <Routes>
        {/* Layout component hosts the Navbar, Footer, and Page Outlet */}
        <Route path="/" element={<Layout />}>
          
          {/* Top-level pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          
          {/* Parameterized Route: matches /users/any_id */}
          <Route path="users/:id" element={<UserDetails />} />
          
          {/* Nested Dashboard Routes */}
          <Route path="dashboard" element={<Dashboard />}>
            {/* Renders Overview by default when visiting /dashboard */}
            <Route index element={<DashboardHome />} />
            {/* Renders /dashboard/profile */}
            <Route path="profile" element={<Profile />} />
            {/* Renders /dashboard/settings */}
            <Route path="settings" element={<Settings />} />
          </Route>
          
          {/* NotFound fallback page */}
          <Route path="404" element={<NotFound />} />
          
          {/* Catch-all redirect demo: redirect invalid paths to /404 page */}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
