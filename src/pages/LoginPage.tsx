import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Leaf, Loader2, Quote } from 'lucide-react';

export function LoginPage() {
  const { user, isLoading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.isNewUser || user.plan === 'free') {
        navigate('/pricing');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-600 to-emerald-500 p-12 flex-col justify-between">
        <div className="flex items-center gap-3 text-white">
          <div className="bg-white/20 p-2 rounded-xl">
            <Leaf className="w-8 h-8" />
          </div>
          <span className="text-2xl font-bold">Digital Carbon Tracker</span>
        </div>
        
        <div className="space-y-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <Quote className="w-10 h-10 text-green-200 mb-4" />
            <p className="text-xl text-white leading-relaxed mb-6">
              "Implementar o Digital Carbon Tracker foi essencial para nossa certificacao B Corp. 
              Em 3 meses, reduzimos 40% das emissoes digitais e nossos clientes adoraram o selo de transparencia."
            </p>
            <div className="flex items-center gap-4">
              <img 
                src="https://ui-avatars.com/api/?name=Carlos+Mendes&background=16a34a&color=fff" 
                alt="Carlos Mendes"
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold text-white">Carlos Mendes</p>
                <p className="text-green-200 text-sm">CEO, TechVerde Solutions</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-green-200 text-sm">Empresas</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-3xl font-bold text-white">2.5M</p>
              <p className="text-green-200 text-sm">kg CO2 medido</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-green-200 text-sm">Satisfacao</p>
            </div>
          </div>
        </div>
        
        <p className="text-green-200 text-sm">
          Conformidade com regulamentacoes ESG 2026
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 justify-center mb-8">
            <div className="bg-green-600 p-2 rounded-xl">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Digital Carbon Tracker</span>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Bem-vindo de volta
              </h1>
              <p className="text-gray-500">
                Acesse sua conta para gerenciar suas metricas de carbono
              </p>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 py-4 px-6 rounded-xl font-semibold hover:border-green-500 hover:bg-green-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )}
              {isLoading ? 'Conectando...' : 'Continuar com Google'}
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">ou</span>
              </div>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition outline-none"
              />
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-600 transition">
                Enviar link magico
              </button>
            </div>

            <p className="text-center text-sm text-gray-500 mt-6">
              Ao continuar, voce concorda com nossos{' '}
              <a href="#" className="text-green-600 hover:underline">Termos de Servico</a>
              {' '}e{' '}
              <a href="#" className="text-green-600 hover:underline">Politica de Privacidade</a>
            </p>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Nao coleta dados pessoais - Conforme LGPD/GDPR
          </p>
        </div>
      </div>
    </div>
  );
}
