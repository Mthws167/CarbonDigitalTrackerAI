import jsPDF from 'jspdf';
import type { CarbonAnalysis } from '../types';
import { formatCarbon, formatBytes } from './carbonCalculator';

export function generateReport(analysis: CarbonAnalysis, companyName: string = 'Sua Empresa'): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  doc.setFillColor(22, 163, 74);
  doc.rect(0, 0, pageWidth, 50, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('Carbon Footprint Report', pageWidth / 2, 25, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`${companyName} - ${analysis.url}`, pageWidth / 2, 38, { align: 'center' });
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.text(`Generated: ${analysis.timestamp.toLocaleDateString('pt-BR')}`, pageWidth / 2, 60, { align: 'center' });
  
  let yPos = 80;
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Summary', 20, yPos);
  yPos += 15;
  
  const ratingColors: Record<string, [number, number, number]> = {
    'A+': [22, 163, 74],
    'A': [34, 197, 94],
    'B': [132, 204, 22],
    'C': [250, 204, 21],
    'D': [249, 115, 22],
    'E': [239, 68, 68],
    'F': [185, 28, 28],
  };
  
  const ratingColor = ratingColors[analysis.rating] || [128, 128, 128];
  doc.setFillColor(...ratingColor);
  doc.roundedRect(20, yPos, 40, 40, 5, 5, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text(analysis.rating, 40, yPos + 28, { align: 'center' });
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Your website is cleaner than ${analysis.percentile}% of pages tested.`, 70, yPos + 20);
  
  yPos += 60;
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Key Metrics', 20, yPos);
  yPos += 15;
  
  const metrics = [
    ['CO2 per Visit', formatCarbon(analysis.carbonPerVisit)],
    ['Monthly CO2 Emissions', formatCarbon(analysis.carbonPerMonth)],
    ['Page Weight', formatBytes(analysis.pageWeight)],
    ['Energy per Visit', `${(analysis.energyPerVisit * 1000000).toFixed(4)} Wh`],
    ['Green Hosting', analysis.greenHosting ? 'Yes' : 'No'],
  ];
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  
  metrics.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.text(label + ':', 25, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(value, 100, yPos);
    yPos += 10;
  });
  
  yPos += 20;
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Recommendations', 20, yPos);
  yPos += 15;
  
  const recommendations = [
    'Optimize images using WebP format and lazy loading',
    'Enable GZIP/Brotli compression on your server',
    'Minimize JavaScript and CSS files',
    'Use a CDN to reduce data transfer distance',
    'Consider switching to a green hosting provider',
    'Implement caching strategies for returning visitors',
  ];
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  recommendations.forEach(rec => {
    doc.text('•  ' + rec, 25, yPos);
    yPos += 8;
  });
  
  yPos += 20;
  
  doc.setFillColor(240, 253, 244);
  doc.rect(15, yPos, pageWidth - 30, 30, 'F');
  
  doc.setTextColor(22, 101, 52);
  doc.setFontSize(9);
  doc.text(
    'This report was generated using the Sustainable Web Design methodology.',
    pageWidth / 2, yPos + 12, { align: 'center' }
  );
  doc.text(
    'For more information, visit websitecarbon.com',
    pageWidth / 2, yPos + 22, { align: 'center' }
  );
  
  doc.save(`carbon-report-${analysis.url.replace(/[^a-z0-9]/gi, '-')}.pdf`);
}
