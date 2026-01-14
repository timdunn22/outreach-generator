import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-6">
              <Link to="/" className="text-xl font-bold text-green-600">Outreach Generator</Link>
              {user && (
                <>
                  <Link to="/campaigns" className="text-gray-600 hover:text-gray-900">Campaigns</Link>
                  <Link to="/prospects" className="text-gray-600 hover:text-gray-900">Prospects</Link>
                  <Link to="/settings" className="text-gray-600 hover:text-gray-900">Settings</Link>
                </>
              )}
            </div>
            {user && (
              <div className="flex items-center gap-4">
                <span className="text-gray-600">{user.email}</span>
                {!user.has_api_key && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">API Key Required</span>
                )}
                <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900">Logout</button>
              </div>
            )}
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
