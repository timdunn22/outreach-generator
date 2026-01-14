import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';

export default function Settings() {
  const { user, updateApiKey } = useAuth();
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await updateApiKey(apiKey);
      setMessage('API key saved successfully!');
      setApiKey('');
    } catch (err) {
      setMessage('Failed to save API key');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Claude API Key</h2>

          {user?.has_api_key ? (
            <div className="bg-green-50 text-green-800 p-3 rounded mb-4">
              API key is configured. You can update it below.
            </div>
          ) : (
            <div className="bg-yellow-50 text-yellow-800 p-3 rounded mb-4">
              Please add your Claude API key to generate emails. Get one at{' '}
              <a href="https://console.anthropic.com/" target="_blank" rel="noreferrer" className="underline">console.anthropic.com</a>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            {message && (
              <div className={message.includes('success') ? 'text-green-600' : 'text-red-600'}>
                {message}
              </div>
            )}
            <button type="submit" disabled={loading} className="py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">
              {loading ? 'Saving...' : 'Save API Key'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
