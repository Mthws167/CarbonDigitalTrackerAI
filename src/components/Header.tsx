import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition">
            <div className="bg-white/20 p-2 rounded-xl">
              <Leaf className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Digital Carbon Tracker</h1>
              <p className="text-green-100 text-xs">ESG Compliance for SMBs</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-green-200 transition text-sm font-medium">
              Analisar
            </Link>
            <Link to="/about" className="hover:text-green-200 transition text-sm font-medium">
              Sobre
            </Link>
            <Link to="/pricing" className="hover:text-green-200 transition text-sm font-medium">
              Precos
            </Link>
            
            {user ? (
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-lg hover:bg-white/30 transition"
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-7 h-7 rounded-full"
                />
                <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition text-sm"
              >
                Entrar
              </Link>
            )}
          </nav>

          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-white/20 flex flex-col gap-3">
            <Link 
              to="/" 
              className="hover:text-green-200 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Analisar
            </Link>
            <Link 
              to="/about" 
              className="hover:text-green-200 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre
            </Link>
            <Link 
              to="/pricing" 
              className="hover:text-green-200 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Precos
            </Link>
            {user ? (
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-lg w-fit"
                onClick={() => setMobileMenuOpen(false)}
              >
                <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full" />
                <span>{user.name}</span>
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold w-fit"
                onClick={() => setMobileMenuOpen(false)}
              >
                Entrar
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
