import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { URLAnalyzer } from './components/URLAnalyzer';
import { ResultsDashboard } from './components/ResultsDashboard';
import { WidgetGenerator } from './components/WidgetGenerator';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { LoginPage } from './pages/LoginPage';
import { PricingPage } from './pages/PricingPage';
import { SuccessPage } from './pages/SuccessPage';
import { AboutPage } from './pages/AboutPage';
import { DashboardPage } from './pages/DashboardPage';
import type { CarbonAnalysis } from './types';
import { analyzeUrl, fetchPageWeight } from './utils/carbonCalculator';

function HomePage() {
  const [analysis, setAnalysis] = useState<CarbonAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (url: string, visits: number, region: string, greenHosting: boolean) => {
    setIsLoading(true);
    try {
      const pageWeight = await fetchPageWeight(url);
      const result = analyzeUrl(pageWeight, visits, region, greenHosting, url);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <URLAnalyzer onAnalyze={handleAnalyze} isLoading={isLoading} />
      {analysis && (
        <>
          <ResultsDashboard analysis={analysis} />
          <WidgetGenerator analysis={analysis} />
        </>
      )}
      <Pricing />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
