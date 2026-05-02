import { Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Overview from './pages/Overview';
import Leads from './pages/Leads';
import Calls from './pages/Calls';
import Messages from './pages/Messages';
import Campaigns from './pages/Campaigns';
import CalendarPage from './pages/Calendar';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/llamadas" element={<Calls />} />
          <Route path="/mensajes" element={<Messages />} />
          <Route path="/campanas" element={<Campaigns />} />
          <Route path="/calendario" element={<CalendarPage />} />
          <Route path="/reportes" element={<Reports />} />
          <Route path="/configuracion" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}
