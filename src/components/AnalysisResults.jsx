import React from 'react';
import { ArrowLeft, Loader, DNA, TrendingUp } from 'lucide-react';
import TraitCard from './TraitCard';

function AnalysisResults({ isAnalyzing, analysisData, onReset }) {
  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-20 h-20 border-4 border-white/30 rounded-full animate-spin border-t-white mx-auto"></div>
            <DNA className="w-8 h-8 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Analyzing your genetic data...
          </h2>
          <p className="text-white/80 mb-8">
            We're scanning for SNPs and mapping them to exciting traits
          </p>
          <div className="space-y-2 text-white/60 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <Loader className="w-4 h-4 animate-spin" />
              <span>Processing FASTA sequences...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysisData) return null;

  const freeTraits = analysisData.availableTraits.filter(trait => !trait.locked);
  const lockedTraits = analysisData.availableTraits.filter(trait => trait.locked);

  return (
    <div className="py-8 animate-fade-in">
      <div className="mb-8">
        <button 
          onClick={onReset}
          className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Upload new file</span>
        </button>
        
        <div className="glass-effect rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h2 className="text-2xl font-bold text-white">Analysis Complete!</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{analysisData.snpsFound}</div>
              <div className="text-white/60 text-sm">SNPs Identified</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{freeTraits.length}</div>
              <div className="text-white/60 text-sm">Free Traits Available</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{lockedTraits.length}</div>
              <div className="text-white/60 text-sm">Premium Traits</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {freeTraits.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
              <span>🎁 Your Free Trait Insights</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freeTraits.map(trait => (
                <TraitCard key={trait.id} trait={trait} />
              ))}
            </div>
          </div>
        )}

        {lockedTraits.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
              <span>🔒 Premium Trait Insights</span>
              <span className="text-sm font-normal text-white/60">($0.10 each)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lockedTraits.map(trait => (
                <TraitCard key={trait.id} trait={trait} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisResults;