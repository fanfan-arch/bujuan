import React, { useState } from 'react';
import { analyzeUserEvent } from '../services/geminiService';
import { AnalysisResult, TagColor } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const EventAnalyzer: React.FC = () => {
  const { t, language } = useLanguage();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeUserEvent(input, language);
      setResult(data);
    } catch (e) {
      alert('Analysis failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-2xl border border-gray-700 shadow-lg mb-6">
      <h2 className="text-xl font-bold text-brand-neon mb-2">🧬 {t('analyze_header')}</h2>
      <p className="text-gray-400 text-sm mb-4">
        {t('analyze_desc')}
      </p>
      
      <textarea
        className="w-full bg-gray-900 text-white p-3 rounded-lg focus:ring-2 focus:ring-brand-neon outline-none resize-none h-32"
        placeholder={t('analyze_placeholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="mt-4 flex justify-end">
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className={`px-6 py-2 rounded-full font-bold text-black transition-all ${
            loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-brand-neon hover:bg-white'
          }`}
        >
          {loading ? t('btn_analyzing') : t('btn_analyze')}
        </button>
      </div>

      {result && (
        <div className="mt-6 animate-float">
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <h3 className="text-white font-bold mb-2">{t('result_summary')}</h3>
            <p className="text-gray-300 text-sm mb-4">{result.summary}</p>

            <h3 className="text-white font-bold mb-2">{t('result_tags')}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {result.extractedTags.map((tag, idx) => (
                <span key={idx} className={`px-3 py-1 rounded-full text-xs font-bold border 
                  ${tag.color === TagColor.RED ? 'border-brand-red text-brand-red' : 
                    tag.color === TagColor.GOLD ? 'border-brand-gold text-brand-gold' : 'border-brand-blue text-brand-blue'}`}>
                  {tag.label} ({tag.weight}%)
                </span>
              ))}
            </div>

            <h3 className="text-white font-bold mb-2">🛠 {t('result_tools')}</h3>
            <div className="space-y-2">
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start space-x-2 bg-gray-800 p-2 rounded">
                  <div className="w-1 h-full bg-brand-neon rounded"></div>
                  <div>
                    <p className="text-brand-neon font-bold text-sm">{rec.toolName}</p>
                    <p className="text-gray-400 text-xs">{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};