import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { prospects, campaigns as campaignsApi, emails } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';

export default function ProspectDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [prospect, setProspect] = useState(null);
  const [campaignsList, setCampaignsList] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [generatedEmails, setGeneratedEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    Promise.all([prospects.get(id), campaignsApi.list()]).then(([p, c]) => {
      setProspect(p.data);
      setGeneratedEmails(p.data.emails || []);
      setCampaignsList(c.data);
      if (c.data.length > 0) setSelectedCampaign(c.data[0].id);
    }).finally(() => setLoading(false));
  }, [id]);

  const handleGenerate = async () => {
    if (!selectedCampaign) { alert('Please select a campaign'); return; }
    setGenerating(true);
    try {
      const res = await emails.generate(id, selectedCampaign);
      setGeneratedEmails([...res.data, ...generatedEmails]);
    } catch (err) {
      alert('Generation failed: ' + (err.response?.data?.error || err.message));
    } finally {
      setGenerating(false);
    }
  };

  const copyEmail = (email) => {
    navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`);
    alert('Email copied to clipboard!');
  };

  if (loading) return <Layout><div className="text-center py-8">Loading...</div></Layout>;
  if (!prospect) return <Layout><div className="text-center py-8 text-red-500">Prospect not found</div></Layout>;

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <Link to="/prospects" className="text-green-600 text-sm">&larr; Back to Prospects</Link>
            <h1 className="text-2xl font-bold text-gray-900 mt-2">{prospect.name}</h1>
            <p className="text-gray-500">{prospect.company_name}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Prospect Info</h2>
            <dl className="space-y-2">
              <div><dt className="text-sm text-gray-500">Email</dt><dd className="font-medium">{prospect.email || 'N/A'}</dd></div>
              <div><dt className="text-sm text-gray-500">Company URL</dt><dd className="font-medium">{prospect.company_url || 'N/A'}</dd></div>
              <div><dt className="text-sm text-gray-500">Scrape Status</dt><dd><span className="px-2 py-1 text-xs rounded bg-gray-100">{prospect.scrape_status || 'pending'}</span></dd></div>
            </dl>
            {prospect.scraped_data && (
              <div className="mt-4 pt-4 border-t">
                <h3 className="text-sm font-medium text-gray-700">Scraped Data</h3>
                <p className="text-sm text-gray-600 mt-1">{prospect.scraped_data.description}</p>
                {prospect.scraped_data.headings?.length > 0 && (
                  <div className="mt-2">
                    <span className="text-xs text-gray-500">Key topics: {prospect.scraped_data.headings.join(', ')}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Generate Emails</h2>
            {!user?.has_api_key ? (
              <div className="text-yellow-800 bg-yellow-50 p-3 rounded">
                Add your Claude API key in <Link to="/settings" className="underline">Settings</Link> first.
              </div>
            ) : campaignsList.length === 0 ? (
              <div className="text-gray-600">
                <Link to="/campaigns/new" className="text-green-600">Create a campaign</Link> first.
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Select Campaign</label>
                  <select value={selectedCampaign} onChange={(e) => setSelectedCampaign(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
                    {campaignsList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <button onClick={handleGenerate} disabled={generating} className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">
                  {generating ? 'Generating 3 variations...' : 'Generate Emails'}
                </button>
              </div>
            )}
          </div>
        </div>

        {generatedEmails.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Generated Emails</h2>
            <div className="space-y-4">
              {generatedEmails.map((email) => (
                <div key={email.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-gray-900">Variation {email.variation_number}</div>
                    <button onClick={() => copyEmail(email)} className="text-sm text-green-600">Copy</button>
                  </div>
                  <div className="text-sm text-gray-700 mb-2"><strong>Subject:</strong> {email.subject}</div>
                  <div className="text-sm text-gray-600 whitespace-pre-wrap">{email.body}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
