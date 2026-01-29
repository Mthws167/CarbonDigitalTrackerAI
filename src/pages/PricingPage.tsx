import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Check, Leaf, ArrowLeft, Loader2, Shield, Zap, Building2 } from 'lucide-react';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 19,
    period: '/mes',
    description: 'Perfeito para pequenas empresas',
    icon: Leaf,
    features: [
      '1 analise por mes',
      'Selo de carbono basico',
      'Relatorio PDF mensal',
      'Suporte por email',
    ],
    limits: {
      analyses: 1,
      visits: 10000,
    },
    popular: false,
  },
  {
    id: 'business',
    name: 'Business',
    price: 49,
    period: '/mes',
    description: 'Para empresas em crescimento',
    icon: Zap,
    features: [
      'Analises ilimitadas',
      'Ate 100k visitas/mes',
      'Relatorios PDF semanais',
      'Acesso a API',
      'Integracao com compensacao',
      'Suporte prioritario',
    ],
    limits: {
      analyses: -1,
      visits: 100000,
    },
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    period: '/mes',
    description: 'Para grandes organizacoes',
    icon: Building2,
    features: [
      'Visitas ilimitadas',
      'Multiplos dominios',
      'Branding customizado',
      'Dashboard em tempo real',
      'Gerente de conta dedicado',
      'SLA garantido',
      'Relatorios ESG completos',
    ],
    limits: {
      analyses: -1,
      visits: -1,
    },
    popular: false,
  },
];

export function PricingPage() {
  const { user, upgradePlan } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSelectPlan = async (planId: string) => {
    setLoading(planId);
    await new Promise(resolve => setTimeout(resolve, 2000));
    upgradePlan(planId as 'starter' | 'business' | 'enterprise');
    navigate('/success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            14 dias de teste gratis
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Escolha seu plano
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {user?.isNewUser 
              ? 'Bem-vindo! Selecione o plano ideal para comecar a medir seu impacto digital.'
              : 'Faca upgrade para desbloquear mais recursos.'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'ring-2 ring-green-500 shadow-2xl scale-105 relative'
                    : 'border border-gray-200 shadow-sm hover:shadow-lg hover:border-green-200'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-emerald-500 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
                    Mais Popular
                  </span>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl ${plan.popular ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Icon className={`w-6 h-6 ${plan.popular ? 'text-green-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-gray-500 text-sm">{plan.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="p-1 bg-green-100 rounded-full mt-0.5">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={loading !== null}
                  className={`w-full py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 shadow-lg shadow-green-500/30'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } disabled:opacity-50`}
                >
                  {loading === plan.id ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    plan.id === 'enterprise' ? 'Falar com Vendas' : 'Comecar Teste Gratis'
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Precisa de algo personalizado?</h3>
          <p className="text-green-100 mb-6">
            Entre em contato para um plano sob medida para sua organizacao.
          </p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition">
            Falar com Especialista
          </button>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Pagamento seguro via Stripe. Cancele a qualquer momento.</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@6.6.6/flags/4x3/br.svg" alt="Brasil" className="w-6 h-4" />
            <span>Faturamento em BRL disponivel</span>
          </div>
        </div>
      </div>
    </div>
  );
}
