import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { prospects } from '../api/client';
import Layout from '../components/Layout';

export default function ProspectForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', company_name: '', company_url: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await prospects.create(form);
      navigate('/prospects');
    } catch (err) {
      setError(err.response?.data?.errors?.join(', ') || 'Failed to save prospect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Add Prospect</h1>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
          {error && <div className="bg-red-50 text-red-500 p-3 rounded">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email (optional)</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Company Name</label>
            <input type="text" required value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Company URL (for scraping)</label>
            <input type="url" value={form.company_url} onChange={(e) => setForm({ ...form, company_url: e.target.value })} placeholder="https://example.com" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={loading} className="flex-1 py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">
              {loading ? 'Saving...' : 'Add Prospect'}
            </button>
            <button type="button" onClick={() => navigate('/prospects')} className="py-2 px-4 border border-gray-300 rounded-md">Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
