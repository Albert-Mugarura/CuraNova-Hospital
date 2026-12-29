import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import DepartmentsPage from './pages/DepartmentsPage'
import DoctorsPage from './pages/DoctorsPage'
import ServicesPage from './pages/ServicesPage'
import AppointmentPage from './pages/AppointmentPage'
import CareersPage from './pages/CareersPage'
import NewsPage from './pages/NewsPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'

import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminJobs from './pages/admin/AdminJobs'
import AdminApplications from './pages/admin/AdminApplications'
import AdminEnquiries from './pages/admin/AdminEnquiries'
import AdminNews from './pages/admin/AdminNews'
import AdminServices from './pages/admin/AdminServices'
import AdminUsers from './pages/admin/AdminUsers'
import AdminSettings from './pages/admin/AdminSettings'

import './index.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route
              path="jobs"
              element={<ProtectedRoute roles={['super_admin', 'admin', 'hr']}><AdminJobs /></ProtectedRoute>}
            />
            <Route
              path="applications"
              element={<ProtectedRoute roles={['super_admin', 'admin', 'hr']}><AdminApplications /></ProtectedRoute>}
            />
            <Route
              path="enquiries"
              element={<ProtectedRoute roles={['super_admin', 'admin', 'receptionist']}><AdminEnquiries /></ProtectedRoute>}
            />
            <Route
              path="news"
              element={<ProtectedRoute roles={['super_admin', 'admin', 'content_manager']}><AdminNews /></ProtectedRoute>}
            />
            <Route
              path="services"
              element={<ProtectedRoute roles={['super_admin', 'admin', 'content_manager']}><AdminServices /></ProtectedRoute>}
            />
            <Route
              path="users"
              element={<ProtectedRoute roles={['super_admin']}><AdminUsers /></ProtectedRoute>}
            />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </>
  )
}
