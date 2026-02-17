import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import AdminLayout from '../components/layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';

// Public pages
import Home from '../pages/public/Home';
import Listing from '../pages/public/Listing';
import Detail from '../pages/public/Detail';
import Contact from '../pages/public/Contact';

// Auth pages
import Login from '../pages/auth/Login';

// Admin pages (protected)
import Dashboard from '../pages/admin/Dashboard';
import Motorcycles from '../pages/admin/Motorcycles';

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/motorcycles" element={<Listing />} />
        <Route path="/motorcycles/:id" element={<Detail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Auth routes */}
      <Route path="/login" element={<Login />} />

      {/* Protected admin routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/motorcycles" element={<Motorcycles />} />
        </Route>
      </Route>

      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
