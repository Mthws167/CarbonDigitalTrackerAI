import type { CarbonAnalysis } from '../types';
import { formatCarbon, formatBytes } from '../utils/carbonCalculator';
import { Award, Leaf, Zap, HardDrive, TrendingDown, TreeDeciduous } from 'lucide-react';

interface ResultsDashboardProps {
  analysis: CarbonAnalysis;
}

const RATING_COLORS: Record<string, string> = {
  'A+': 'from-green-500 to-emerald-400',
  'A': 'from-green-400 to-emerald-300',
  'B': 'from-lime-500 to-green-400',
  'C': 'from-yellow-400 to-amber-300',
  'D': 'from-orange-500 to-amber-400',
  'E': 'from-red-500 to-orange-400',
  'F': 'from-red-700 to-red-500',
};

const RATING_BG: Record<string, string> = {
  'A+': 'bg-green-50 border-green-200',
  'A': 'bg-green-50 border-green-200',
  'B': 'bg-lime-50 border-lime-200',
  'C': 'bg-yellow-50 border-yellow-200',
  'D': 'bg-orange-50 border-orange-200',
  'E': 'bg-red-50 border-red-200',
  'F': 'bg-red-50 border-red-200',
};

export function ResultsDashboard({ analysis }: ResultsDashboardProps) {
  const treesEquivalent = (analysis.carbonPerMonth / 1000 / 21).toFixed(1);
  
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Analysis Results</h3>
          <p className="text-gray-600">{analysis.url}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className={`p-6 rounded-2xl border-2 ${RATING_BG[analysis.rating]} text-center`}>
            <div className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${RATING_COLORS[analysis.rating]} flex items-center justify-center mb-4`}>
              <span className="text-4xl font-bold text-white">{analysis.rating}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-700 font-medium">
              <Award className="w-5 h-5" />
              Carbon Rating
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Cleaner than {analysis.percentile}% of websites
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">CO2 per Visit</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCarbon(analysis.carbonPerVisit)}
                </p>
              </div>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${RATING_COLORS[analysis.rating]}`}
                style={{ width: `${Math.min(100, analysis.percentile)}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <TrendingDown className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Monthly Emissions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCarbon(analysis.carbonPerMonth)}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Based on estimated monthly traffic
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <HardDrive className="w-4 h-4" />
              Page Weight
            </div>
            <p className="text-xl font-semibold text-gray-900">
              {formatBytes(analysis.pageWeight)}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <Zap className="w-4 h-4" />
              Energy per Visit
            </div>
            <p className="text-xl font-semibold text-gray-900">
              {(analysis.energyPerVisit * 1000000).toFixed(4)} Wh
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <TreeDeciduous className="w-4 h-4" />
              Trees to Offset
            </div>
            <p className="text-xl font-semibold text-gray-900">
              {treesEquivalent} trees/year
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <Leaf className="w-4 h-4" />
              Green Hosting
            </div>
            <p className={`text-xl font-semibold ${analysis.greenHosting ? 'text-green-600' : 'text-gray-400'}`}>
              {analysis.greenHosting ? 'Yes' : 'No'}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 text-white">
          <h4 className="text-lg font-semibold mb-4">Recommendations to Reduce Emissions</h4>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Optimize images with WebP format and lazy loading',
              'Enable GZIP/Brotli compression',
              'Minimize JavaScript and CSS bundles',
              'Use a CDN to reduce transfer distance',
              'Switch to a green hosting provider',
              'Implement aggressive caching strategies',
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-green-200">•</span>
                <span className="text-green-50">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
