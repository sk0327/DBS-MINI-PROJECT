import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Packages from './pages/Packages';
import PackageDetails from './pages/PackageDetails';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import { AuthProvider, AuthContext } from './context/AuthContext';

const ProtectedAdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return null;
  if (!user || user.role !== 'admin') return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<><Landing /><Footer /></>} />
          <Route path="/packages" element={<><Packages /><Footer /></>} />
          <Route path="/packages/:id" element={<><PackageDetails /><Footer /></>} />
          <Route path="/booking/:id" element={<><Booking /><Footer /></>} />
          <Route path="/dashboard" element={<><Dashboard /><Footer /></>} />
          <Route path="/login" element={<><Login /><Footer /></>} />
          <Route path="/admin" element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
