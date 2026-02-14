import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Articulos from './pages/Articulos';
import Ubicaciones from './pages/Ubicaciones';
import Planificador from './pages/Planificador';
import Reportes from './pages/Reportes';
import Usuarios from './pages/Usuarios';
import Login from './pages/Login';
import { useStock } from './context/StockContext';

function ProtectedRoute({ children }) {
  const { state } = useStock();
  if (!state.user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AdminRoute({ children }) {
  const { state } = useStock();
  if (state.user?.rol !== 'Administrador') {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default function App() {
  const location = useLocation();
  const { state } = useStock();

  if (location.pathname === '/login') {
    return (
      <Routes location={location}>
        <Route path="/login" element={state.user ? <Navigate to="/" replace /> : <Login />} />
      </Routes>
    );
  }

  return (
    <ProtectedRoute>
      <Layout>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/articulos" element={<AdminRoute><Articulos /></AdminRoute>} />
          <Route path="/ubicaciones" element={<AdminRoute><Ubicaciones /></AdminRoute>} />
          <Route path="/planificador" element={<Planificador />} />
          <Route path="/reportes" element={<AdminRoute><Reportes /></AdminRoute>} />
          <Route path="/usuarios" element={<AdminRoute><Usuarios /></AdminRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </ProtectedRoute>
  );
}
