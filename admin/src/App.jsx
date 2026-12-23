import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import DashboardOverview from './pages/DashboardOverview';
import UserManagement from './components/UserManagement';
import PackageManagement from './components/PackageManagement';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/dashboard" element={<AdminDashboard />}>
        <Route index element={<DashboardOverview />} />
        <Route path="users" element={<UserManagement role="traveler" />} />
        <Route path="guides" element={<UserManagement role="guide" />} />
        <Route path="packages" element={<PackageManagement />} />
        <Route path="settings" element={<div className="p-8 text-zinc-500 font-medium italic">Platform settings coming soon...</div>} />
      </Route>
    </Routes>
  );
}

export default App;
