import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { campaigns, prospects } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ campaigns: 0, prospects: 0 });
  const [recentProspects, setRecentProspects] = useState([]);

  useEffect(() => {
    Promise.all([campaigns.list(), prospects.list()]).then(([c, p]) => {
      setStats({ campaigns: c.data.length, prospects: p.data.length });
      setRecentProspects(p.data.slice(0, 5));
    });
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

        {!user?.has_api_key && (
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <p className="text-yellow-800">Please add your Claude API key in <Link to="/settings" className="underline">Settings</Link> to generate emails.</p>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-green-600">{stats.campaigns}</div>
            <div className="text-gray-500">Campaigns</div>
            <Link to="/campaigns" className="text-sm text-green-600 mt-2 inline-block">Manage campaigns &rarr;</Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-green-600">{stats.prospects}</div>
            <div className="text-gray-500">Prospects</div>
            <Link to="/prospects" className="text-sm text-green-600 mt-2 inline-block">Manage prospects &rarr;</Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-gray-700 font-medium">Quick Actions</div>
            <div className="mt-2 space-y-2">
              <Link to="/campaigns/new" className="block text-sm text-green-600">+ New Campaign</Link>
              <Link to="/prospects/new" className="block text-sm text-green-600">+ Add Prospect</Link>
            </div>
          </div>
        </div>

        {recentProspects.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Prospects</h2>
            <div className="space-y-2">
              {recentProspects.map((p) => (
                <div key={p.id} className="flex justify-between items-center py-2 border-b">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.company_name}</div>
                  </div>
                  <Link to={`/prospects/${p.id}`} className="text-green-600 text-sm">View</Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
