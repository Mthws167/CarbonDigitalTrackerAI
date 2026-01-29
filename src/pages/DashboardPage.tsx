import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { 
  Leaf, Plus, Globe, TrendingDown, Calendar, 
  FileText, Settings, LogOut, BarChart3 
} from 'lucide-react';

interface Domain {
  id: string;
  url: string;
  lastAnalysis: Date;
  carbonPerVisit: number;
  rating: string;
  monthlyVisits: number;
}

const MOCK_DOMAINS: Domain[] = [
  {
    id: '1',
    url: 'https://meusite.com.br',
    lastAnalysis: new Date('2026-01-28'),
    carbonPerVisit: 0.24,
    rating: 'B',
    monthlyVisits: 15000,
  },
  {
    id: '2',
    url: 'https://loja.meusite.com.br',
    lastAnalysis: new Date('2026-01-25'),
    carbonPerVisit: 0.52,
    rating: 'D',
    monthlyVisits: 8000,
  },
];

export function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [domains] = useState<Domain[]>(MOCK_DOMAINS);

  const totalMonthlyCarbon = domains.reduce(
    (acc, d) => acc + d.carbonPerVisit * d.monthlyVisits, 0
  );

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Gerencie seus dominios e metricas de carbono</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-gray-200">
              <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
              <div>
                <p className="font-medium text-gray-900 text-sm">{user?.name}</p>
                <p className="text-xs text-green-600 capitalize">{user?.plan}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="p-2 text-gray-500 hover:text-red-600 transition"
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Globe className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-500 text-sm">Dominios</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{domains.length}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Leaf className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-gray-500 text-sm">CO2 Mensal</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {(totalMonthlyCarbon / 1000).toFixed(1)} kg
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingDown className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-500 text-sm">Reducao</span>
            </div>
            <p className="text-3xl font-bold text-green-600">-12%</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-500 text-sm">Rating Medio</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">B</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Seus Dominios</h2>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <Plus className="w-4 h-4" />
              Novo Dominio
            </button>
          </div>

          <div className="divide-y divide-gray-100">
            {domains.map(domain => (
              <div key={domain.id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white ${
                      domain.rating <= 'B' ? 'bg-green-500' : 
                      domain.rating === 'C' ? 'bg-yellow-500' : 'bg-orange-500'
                    }`}>
                      {domain.rating}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{domain.url}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {domain.lastAnalysis.toLocaleDateString('pt-BR')}
                        </span>
                        <span>{domain.monthlyVisits.toLocaleString()} visitas/mes</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        {domain.carbonPerVisit.toFixed(2)}g
                      </p>
                      <p className="text-sm text-gray-500">CO2/visita</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-green-600 transition">
                        <FileText className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 transition">
                        <Settings className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
