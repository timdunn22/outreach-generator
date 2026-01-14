import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { campaigns } from '../api/client';
import Layout from '../components/Layout';

export default function Campaigns() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    campaigns.list().then((res) => setList(res.data)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this campaign?')) return;
    await campaigns.delete(id);
    setList(list.filter((c) => c.id !== id));
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <Link to="/campaigns/new" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">+ New Campaign</Link>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : list.length === 0 ? (
          <div className="text-center py-8 bg-white rounded-lg shadow">
            <p className="text-gray-500">No campaigns yet. Create your first one!</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((c) => (
              <div key={c.id} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-medium text-gray-900">{c.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{c.value_prop}</p>
                <div className="mt-4 flex gap-2">
                  <Link to={`/campaigns/${c.id}/edit`} className="text-green-600 text-sm">Edit</Link>
                  <button onClick={() => handleDelete(c.id)} className="text-red-600 text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
