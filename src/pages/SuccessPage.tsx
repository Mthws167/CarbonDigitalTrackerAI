import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Leaf, Sparkles, ArrowRight, Download, Code } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  speed: number;
  type: 'leaf' | 'sparkle';
}

function ConfettiLeaves() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const initialParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10 - Math.random() * 20,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5,
      opacity: 0.6 + Math.random() * 0.4,
      speed: 1 + Math.random() * 2,
      type: Math.random() > 0.3 ? 'leaf' : 'sparkle',
    }));
    setParticles(initialParticles);

    const interval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          y: p.y + p.speed,
          x: p.x + Math.sin(p.y / 30) * 0.5,
          rotation: p.rotation + 2,
          opacity: p.y > 80 ? p.opacity - 0.02 : p.opacity,
        })).map(p => 
          p.y > 110 ? { ...p, y: -10, x: Math.random() * 100, opacity: 0.6 + Math.random() * 0.4 } : p
        )
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute transition-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `rotate(${p.rotation}deg) scale(${p.scale})`,
            opacity: p.opacity,
          }}
        >
          {p.type === 'leaf' ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.97C7.14 20.12 7.64 20.22 8.14 20.22C12 20.22 15 17.22 15 14C15 13.11 14.78 12.26 14.4 11.5C16.5 10.96 18 9.13 18 7V6C18 6 17 6 17 8Z" 
                fill="#22c55e"
              />
            </svg>
          ) : (
            <Sparkles className="w-4 h-4 text-yellow-400" />
          )}
        </div>
      ))}
    </div>
  );
}

export function SuccessPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const planNames: Record<string, string> = {
    starter: 'Starter',
    business: 'Business',
    enterprise: 'Enterprise',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      {showConfetti && <ConfettiLeaves />}
      
      <div className="max-w-lg w-full text-center">
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-50" />
          
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
              <Leaf className="w-12 h-12 text-white" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Parabens!
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Sua assinatura <span className="font-semibold text-green-600">{planNames[user?.plan || 'starter']}</span> esta ativa
            </p>

            <div className="bg-green-50 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-green-700 mb-3">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">Voce esta ajudando o planeta!</span>
              </div>
              <p className="text-green-600 text-sm">
                Agora voce pode medir, reportar e reduzir a pegada de carbono digital 
                da sua empresa de forma simples e transparente.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/')}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-600 transition flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
              >
                <Code className="w-5 h-5" />
                Gerar meu primeiro selo
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Ir para o Dashboard
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-500">
                Um email de confirmacao foi enviado para
              </p>
              <p className="font-medium text-gray-700">{user?.email}</p>
            </div>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-6">
          Precisa de ajuda? <a href="#" className="text-green-600 hover:underline">Fale com nosso suporte</a>
        </p>
      </div>
    </div>
  );
}
