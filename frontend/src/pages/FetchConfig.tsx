import { useState } from 'react';
import { fetchConfiguration } from '../services/api';

const FetchConfig = () => {
  const [configId, setConfigId] = useState('');
  const [data, setData] = useState<string[][] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configId.trim()) {
      setError('Please enter a configuration ID');
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await fetchConfiguration(configId.trim());
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch configuration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Fetch Configuration
          </h1>

          <form onSubmit={handleSubmit} className="mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={configId}
                onChange={(e) => setConfigId(e.target.value)}
                placeholder="Enter Configuration ID"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Loading...' : 'Submit'}
              </button>
            </div>
          </form>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {data && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Configuration Data:</h2>
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 overflow-x-auto">
                <div className="inline-block min-w-full">
                  <table className="min-w-full">
                    <tbody>
                      {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b border-gray-200 last:border-b-0">
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="px-4 py-3 text-gray-900 font-mono text-sm bg-white border-r border-gray-200 last:border-r-0"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {!data && !error && !loading && (
            <div className="text-center text-gray-500 py-12">
              <p>Enter a configuration ID and click Submit to fetch data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FetchConfig;

