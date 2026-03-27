import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/eventmanagement_Navbar';
import Login from './pages/eventmanagement_Login';
import Register from './pages/eventmanagement_Register';
import EventList from './pages/eventmanagement_EventList';
import EventDetail from './pages/eventmanagement_EventDetail';
import StudentDashboard from './pages/eventmanagement_StudentDashboard';
import AdminDashboard from './pages/eventmanagement_AdminDashboard';
import CreateEvent from './pages/eventmanagement_CreateEvent';
import RiskDashboard from './pages/eventmanagement_RiskDashboard';
import ManualOverrides from './pages/eventmanagement_ManualOverrides';
import AuditTrail from './pages/eventmanagement_AuditTrail';
import { AuthProvider, useAuth } from './context/eventmanagement_AuthContext';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="container" style={{ paddingTop: '2rem' }}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
};

function AppRoutes() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <div className="container animate-fade-in">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Public/Shared Routes */}
            <Route path="/events" element={<ProtectedRoute><EventList /></ProtectedRoute>} />
            <Route path="/events/:id" element={<ProtectedRoute><EventDetail /></ProtectedRoute>} />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['Student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events/create"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/risk"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <RiskDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/overrides"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <ManualOverrides />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/audit"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AuditTrail />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
