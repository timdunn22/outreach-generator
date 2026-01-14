import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import CampaignForm from './pages/CampaignForm';
import Prospects from './pages/Prospects';
import ProspectForm from './pages/ProspectForm';
import ProspectDetail from './pages/ProspectDetail';
import Settings from './pages/Settings';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/campaigns" element={<PrivateRoute><Campaigns /></PrivateRoute>} />
          <Route path="/campaigns/new" element={<PrivateRoute><CampaignForm /></PrivateRoute>} />
          <Route path="/campaigns/:id/edit" element={<PrivateRoute><CampaignForm /></PrivateRoute>} />
          <Route path="/prospects" element={<PrivateRoute><Prospects /></PrivateRoute>} />
          <Route path="/prospects/new" element={<PrivateRoute><ProspectForm /></PrivateRoute>} />
          <Route path="/prospects/:id" element={<PrivateRoute><ProspectDetail /></PrivateRoute>} />
          <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
