import type { WidgetConfig, CarbonAnalysis } from '../types';

export function generateWidgetCode(config: WidgetConfig, analysis: CarbonAnalysis): string {
  const carbonGrams = analysis.carbonPerVisit.toFixed(2);
  const rating = analysis.rating;
  
  return `<!-- Digital Carbon Tracker Widget -->
<script>
(function() {
  var config = {
    carbonPerVisit: ${carbonGrams},
    rating: "${rating}",
    theme: "${config.theme}",
    position: "${config.position}",
    companyId: "${config.companyId}"
  };
  
  var style = document.createElement('style');
  style.textContent = \`
    .dct-widget {
      position: fixed;
      \${config.position === 'bottom-left' ? 'left: 20px;' : 'right: 20px;'}
      bottom: 20px;
      background: \${config.theme === 'dark' ? '#1f2937' : '#ffffff'};
      color: \${config.theme === 'dark' ? '#f3f4f6' : '#1f2937'};
      padding: 12px 16px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: transform 0.2s;
    }
    .dct-widget:hover { transform: translateY(-2px); }
    .dct-widget-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #22c55e, #16a34a);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .dct-widget-icon svg { width: 18px; height: 18px; fill: white; }
    .dct-widget-text { line-height: 1.4; }
    .dct-widget-value { font-weight: 600; color: #22c55e; }
    .dct-widget-rating {
      background: #22c55e;
      color: white;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 11px;
    }
  \`;
  document.head.appendChild(style);
  
  var widget = document.createElement('div');
  widget.className = 'dct-widget';
  widget.innerHTML = \`
    <div class="dct-widget-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
    </div>
    <div class="dct-widget-text">
      <div>This site emits <span class="dct-widget-value">\${config.carbonPerVisit}g CO2</span>/visit</div>
      <div>Carbon Rating: <span class="dct-widget-rating">\${config.rating}</span></div>
    </div>
  \`;
  
  document.body.appendChild(widget);
})();
</script>
<!-- End Digital Carbon Tracker Widget -->`;
}

export function generateInlineWidgetCode(analysis: CarbonAnalysis): string {
  const carbonGrams = analysis.carbonPerVisit.toFixed(2);
  const rating = analysis.rating;
  
  return `<a href="https://digitalcarbontracker.com" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:8px 12px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;color:#166534;font-family:system-ui;font-size:12px;text-decoration:none;">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#22c55e"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
  <span><strong>${carbonGrams}g CO2</strong>/visit | Rating: <strong>${rating}</strong></span>
</a>`;
}

export function generateBadgeUrl(analysis: CarbonAnalysis, companyId: string): string {
  return `https://api.digitalcarbontracker.com/badge/${companyId}?rating=${analysis.rating}&carbon=${analysis.carbonPerVisit.toFixed(2)}`;
}
