import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 text-white mb-4">
              <Leaf className="w-6 h-6 text-green-500" />
              <span className="font-bold">Digital Carbon Tracker</span>
            </Link>
            <p className="text-sm">
              Ajudando empresas a medir e reduzir sua pegada de carbono digital para conformidade ESG.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-green-400 transition">Analisar</Link></li>
              <li><Link to="/pricing" className="hover:text-green-400 transition">Precos</Link></li>
              <li><a href="#" className="hover:text-green-400 transition">API</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Integracoes</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition">Documentacao</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Blog</a></li>
              <li><Link to="/about" className="hover:text-green-400 transition">Metodologia</Link></li>
              <li><a href="#" className="hover:text-green-400 transition">Suporte</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-400 transition">Politica de Privacidade</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Termos de Servico</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Conformidade GDPR</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Conformidade LGPD</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            2026 Digital Carbon Tracker. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500">
            Calculos baseados na metodologia Sustainable Web Design
          </p>
        </div>
      </div>
    </footer>
  );
}
