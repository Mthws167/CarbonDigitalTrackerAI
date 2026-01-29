import { useState } from 'react';
import type { CarbonAnalysis, WidgetConfig } from '../types';
import { generateWidgetCode, generateInlineWidgetCode } from '../utils/widgetGenerator';
import { Copy, Check, Code, Download, FileText, Eye, Sparkles } from 'lucide-react';
import { generateReport } from '../utils/pdfGenerator';

interface WidgetGeneratorProps {
  analysis: CarbonAnalysis;
}

type WidgetType = 'floating' | 'inline';

export function WidgetGenerator({ analysis }: WidgetGeneratorProps) {
  const [config, setConfig] = useState<WidgetConfig>({
    theme: 'light',
    position: 'bottom-right',
    showDetails: true,
    companyId: 'demo-' + Math.random().toString(36).substr(2, 9),
    domain: analysis.url,
  });
  const [widgetType, setWidgetType] = useState<WidgetType>('floating');
  const [copied, setCopied] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const widgetCode = generateWidgetCode(config, analysis);
  const inlineCode = generateInlineWidgetCode(analysis);
  const activeCode = widgetType === 'floating' ? widgetCode : inlineCode;

  const copyToClipboard = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownloadPDF = () => {
    generateReport(analysis, companyName || 'Your Company');
  };

  const RATING_COLORS: Record<string, { bg: string; text: string }> = {
    'A+': { bg: 'bg-green-500', text: 'text-green-500' },
    'A': { bg: 'bg-green-400', text: 'text-green-400' },
    'B': { bg: 'bg-lime-500', text: 'text-lime-500' },
    'C': { bg: 'bg-yellow-500', text: 'text-yellow-500' },
    'D': { bg: 'bg-orange-500', text: 'text-orange-500' },
    'E': { bg: 'bg-red-400', text: 'text-red-400' },
    'F': { bg: 'bg-red-600', text: 'text-red-600' },
  };

  const ratingColor = RATING_COLORS[analysis.rating] || RATING_COLORS['C'];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Widget Interativo
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Obtenha seu Selo de Carbono</h3>
          <p className="text-gray-600">Adicione um selo de conformidade ao seu site com uma linha de codigo</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Code className="w-5 h-5" />
                Configuracoes do Widget
              </h4>
              
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Tipo de Widget</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setWidgetType('floating')}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        widgetType === 'floating'
                          ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                          : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-green-300'
                      }`}
                    >
                      Flutuante
                    </button>
                    <button
                      onClick={() => setWidgetType('inline')}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        widgetType === 'inline'
                          ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                          : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-green-300'
                      }`}
                    >
                      Inline (Footer)
                    </button>
                  </div>
                </div>

                {widgetType === 'floating' && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">Tema</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['light', 'dark'] as const).map((theme) => (
                          <button
                            key={theme}
                            onClick={() => setConfig({ ...config, theme })}
                            className={`px-4 py-3 rounded-xl capitalize font-medium transition-all flex items-center justify-center gap-2 ${
                              config.theme === theme
                                ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-green-300'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full ${theme === 'light' ? 'bg-white border border-gray-300' : 'bg-gray-800'}`} />
                            {theme === 'light' ? 'Claro' : 'Escuro'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">Posicao</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['bottom-left', 'bottom-right'] as const).map((pos) => (
                          <button
                            key={pos}
                            onClick={() => setConfig({ ...config, position: pos })}
                            className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                              config.position === pos
                                ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                                : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-green-300'
                            }`}
                          >
                            {pos === 'bottom-left' ? 'Inferior Esquerdo' : 'Inferior Direito'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Baixar Relatorio PDF
              </h4>
              <div className="space-y-4">
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Nome da Empresa (opcional)"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition outline-none"
                />
                <button
                  onClick={handleDownloadPDF}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-600 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Baixar Relatorio de Carbono
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
              <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
                <Eye className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Live Preview</span>
                <span className="ml-auto text-xs text-gray-500">Passe o mouse para ver a interacao</span>
              </div>
              
              <div className={`relative h-64 ${config.theme === 'dark' && widgetType === 'floating' ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
                <div className="absolute inset-4 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Conteudo do seu site</span>
                </div>

                {widgetType === 'floating' ? (
                  <div
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className={`absolute ${config.position === 'bottom-left' ? 'left-4' : 'right-4'} bottom-4 transition-all duration-300 cursor-pointer ${isHovered ? 'scale-105 -translate-y-1' : ''}`}
                    style={{
                      background: config.theme === 'dark' ? '#1f2937' : '#ffffff',
                      color: config.theme === 'dark' ? '#f3f4f6' : '#1f2937',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      boxShadow: isHovered 
                        ? '0 8px 30px rgba(0,0,0,0.2)' 
                        : '0 4px 20px rgba(0,0,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                    </div>
                    <div className="text-xs leading-relaxed">
                      <div>
                        Este site emite <span className={`font-bold ${ratingColor.text}`}>{analysis.carbonPerVisit.toFixed(2)}g CO2</span>/visita
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="opacity-70">Rating:</span>
                        <span className={`${ratingColor.bg} text-white px-2 py-0.5 rounded text-xs font-bold`}>
                          {analysis.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                    <div 
                      onMouseEnter={() => setIsHovered(true)}
                      onMouseLeave={() => setIsHovered(false)}
                      className={`inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg transition-all duration-300 cursor-pointer ${isHovered ? 'shadow-lg border-green-400 bg-green-100' : ''}`}
                    >
                      <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                      <span className="text-xs text-green-700">
                        <strong>{analysis.carbonPerVisit.toFixed(2)}g CO2</strong>/visita | Rating: <strong>{analysis.rating}</strong>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-white flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  {widgetType === 'floating' ? 'Codigo do Widget Flutuante' : 'Codigo do Badge Inline'}
                </h4>
                <button
                  onClick={() => copyToClipboard(activeCode, 'code')}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition text-sm font-medium"
                >
                  {copied === 'code' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar Codigo
                    </>
                  )}
                </button>
              </div>
              <pre className="text-green-400 text-xs overflow-x-auto max-h-40 overflow-y-auto bg-gray-950 rounded-xl p-4">
                <code>{activeCode}</code>
              </pre>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Dica Pro</h4>
                  <p className="text-gray-600 text-sm">
                    Cole o codigo antes do fechamento da tag <code className="bg-green-100 px-1 rounded">&lt;/body&gt;</code> do seu site. 
                    O widget carrega de forma assincrona e nao afeta a performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
