import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { prospects } from '../api/client';
import Layout from '../components/Layout';

export default function Prospects() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospects.list().then((res) => setList(res.data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this prospect?')) return;
    await prospects.delete(id);
    setList(list.filter((p) => p.id !== id));
  };

  const handleScrape = async (id) => {
    try {
      const res = await prospects.scrape(id);
      setList(list.map((p) => (p.id === id ? res.data : p)));
    } catch (err) {
      alert('Scraping failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const getStatusBadge = (status) => {
    const colors = { pending: 'bg-gray-100 text-gray-800', in_progress: 'bg-blue-100 text-blue-800', completed: 'bg-green-100 text-green-800', failed: 'bg-red-100 text-red-800' };
    return colors[status] || colors.pending;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Prospects</h1>
          <Link to="/prospects/new" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">+ Add Prospect</Link>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : list.length === 0 ? (
          <div className="text-center py-8 bg-white rounded-lg shadow">
            <p className="text-gray-500">No prospects yet. Add your first one!</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scrape Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {list.map((p) => (
                  <tr key={p.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{p.name}</div>
                      <div className="text-sm text-gray-500">{p.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{p.company_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded ${getStatusBadge(p.scrape_status)}`}>{p.scrape_status || 'pending'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <Link to={`/prospects/${p.id}`} className="text-green-600">View</Link>
                      {p.company_url && p.scrape_status !== 'completed' && (
                        <button onClick={() => handleScrape(p.id)} className="text-blue-600">Scrape</button>
                      )}
                      <button onClick={() => handleDelete(p.id)} className="text-red-600">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}
