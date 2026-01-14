import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { campaigns } from '../api/client';
import Layout from '../components/Layout';

export default function CampaignForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', value_prop: '', service_description: '', tone: 'professional' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      campaigns.get(id).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await campaigns.update(id, form);
      } else {
        await campaigns.create(form);
      }
      navigate('/campaigns');
    } catch (err) {
      setError(err.response?.data?.errors?.join(', ') || 'Failed to save campaign');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{id ? 'Edit' : 'New'} Campaign</h1>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
          {error && <div className="bg-red-50 text-red-500 p-3 rounded">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-gray-700">Campaign Name</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Value Proposition</label>
            <textarea rows={3} required value={form.value_prop} onChange={(e) => setForm({ ...form, value_prop: e.target.value })} placeholder="What unique value do you offer?" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Service Description</label>
            <textarea rows={3} required value={form.service_description} onChange={(e) => setForm({ ...form, service_description: e.target.value })} placeholder="Describe your service in detail..." className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Tone</label>
            <select value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="casual">Casual</option>
              <option value="direct">Direct</option>
            </select>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={loading} className="flex-1 py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Campaign'}
            </button>
            <button type="button" onClick={() => navigate('/campaigns')} className="py-2 px-4 border border-gray-300 rounded-md">Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
