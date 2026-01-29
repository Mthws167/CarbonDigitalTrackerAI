import { useState } from 'react';
import { Search, Loader2, Globe, Server, Users } from 'lucide-react';

interface URLAnalyzerProps {
  onAnalyze: (url: string, visits: number, region: string, greenHosting: boolean) => void;
  isLoading: boolean;
}

const REGIONS = [
  { value: 'global', label: 'Global Average' },
  { value: 'brazil', label: 'Brazil' },
  { value: 'usa', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'germany', label: 'Germany' },
  { value: 'france', label: 'France' },
  { value: 'canada', label: 'Canada' },
  { value: 'australia', label: 'Australia' },
  { value: 'japan', label: 'Japan' },
  { value: 'india', label: 'India' },
  { value: 'china', label: 'China' },
];

export function URLAnalyzer({ onAnalyze, isLoading }: URLAnalyzerProps) {
  const [url, setUrl] = useState('');
  const [monthlyVisits, setMonthlyVisits] = useState('10000');
  const [region, setRegion] = useState('global');
  const [greenHosting, setGreenHosting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim(), parseInt(monthlyVisits) || 10000, region, greenHosting);
    }
  };

  return (
    <section id="analyze" className="bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Measure Your Website's Carbon Footprint
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enter your website URL to calculate CO2 emissions per visit using the 
            Sustainable Web Design methodology. Get a compliance badge and detailed report.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Globe className="w-4 h-4" />
                Website URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition outline-none"
                required
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4" />
                  Monthly Visits
                </label>
                <input
                  type="number"
                  value={monthlyVisits}
                  onChange={(e) => setMonthlyVisits(e.target.value)}
                  placeholder="10000"
                  min="100"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Server className="w-4 h-4" />
                  Server Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition outline-none bg-white"
                >
                  {REGIONS.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end pb-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={greenHosting}
                    onChange={(e) => setGreenHosting(e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Green Hosting</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !url.trim()}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Analyze Carbon Footprint
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
