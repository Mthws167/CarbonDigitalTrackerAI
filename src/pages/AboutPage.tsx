import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { 
  Leaf, Target, Cpu, Shield, Award, ArrowRight, 
  Globe, Zap, BarChart3, CheckCircle2, Users, Building2 
} from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-b from-green-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="w-4 h-4" />
              Nossa Missao
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Descarbonizar a infraestrutura digital da internet
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              A internet e responsavel por 3.7% das emissoes globais de carbono - 
              mais que toda a aviacao comercial. Estamos aqui para mudar isso.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 text-white px-8 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-600 transition shadow-lg shadow-green-500/30"
            >
              Analisar meu site agora
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Cpu className="w-4 h-4" />
                Metodologia
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Ciencia por tras do calculo
              </h2>
              <p className="text-gray-600 mb-6">
                Utilizamos a metodologia <strong>Sustainable Web Design</strong>, 
                um padrao aberto e auditavel desenvolvido por especialistas em 
                sustentabilidade digital.
              </p>
              
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">A Formula:</h4>
                <div className="bg-white rounded-xl p-4 font-mono text-sm text-gray-700 border border-gray-200">
                  <p className="mb-2">CO2 = Dados Transferidos (GB) x</p>
                  <p className="mb-2 pl-8">Energia por GB (kWh) x</p>
                  <p className="pl-8">Intensidade de Carbono da Rede (gCO2/kWh)</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Globe className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Intensidade Regional</h4>
                    <p className="text-gray-600 text-sm">
                      Consideramos a matriz energetica de cada pais onde o servidor esta hospedado.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Zap className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Green Hosting</h4>
                    <p className="text-gray-600 text-sm">
                      Servidores com energia renovavel tem reducao de ate 91% nas emissoes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Cache Inteligente</h4>
                    <p className="text-gray-600 text-sm">
                      Visitantes recorrentes transferem 98% menos dados gracas ao cache.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-600 to-emerald-500 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Impacto Real</h3>
              <div className="space-y-6">
                <div className="bg-white/10 rounded-2xl p-6">
                  <p className="text-5xl font-bold mb-2">2.5M</p>
                  <p className="text-green-100">kg de CO2 medidos ate hoje</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6">
                  <p className="text-5xl font-bold mb-2">500+</p>
                  <p className="text-green-100">empresas usando nossa plataforma</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6">
                  <p className="text-5xl font-bold mb-2">35%</p>
                  <p className="text-green-100">reducao media apos otimizacao</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              Por que nos escolher?
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              O diferencial para 2026
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Com as novas regulamentacoes ESG, pequenas e medias empresas 
              precisam reportar seu impacto ambiental - incluindo o digital.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Simplicidade</h3>
              <p className="text-gray-600">
                Implementacao em 5 minutos. Basta colar uma linha de codigo 
                e seu selo de conformidade esta ativo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Conformidade 2026</h3>
              <p className="text-gray-600">
                Atenda as novas exigencias de relatorio de impacto ambiental 
                digital para PMEs antes do prazo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Confianca do Consumidor</h3>
              <p className="text-gray-600">
                73% dos consumidores preferem empresas transparentes sobre 
                seu impacto ambiental.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Empresas que confiam em nos
            </h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {['TechVerde', 'EcoStartup', 'GreenCorp', 'SustainaBiz', 'CleanTech'].map(company => (
              <div key={company} className="flex items-center gap-2">
                <Building2 className="w-8 h-8 text-gray-400" />
                <span className="text-xl font-semibold text-gray-400">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Leaf className="w-16 h-16 text-white/80 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-6">
            Pronto para medir seu impacto?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Junte-se a centenas de empresas que ja estao liderando 
            a transformacao digital sustentavel.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition shadow-lg"
          >
            Analisar meu site gratuitamente
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
