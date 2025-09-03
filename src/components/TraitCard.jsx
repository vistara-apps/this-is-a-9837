import React, { useState } from 'react';
import { Lock, Unlock, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useUser } from '../context/UserContext';

function TraitCard({ trait }) {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(!trait.locked);
  const [error, setError] = useState('');
  const { createSession } = usePaymentContext();
  const { credits, useCredit } = useUser();

  const handleUnlock = async () => {
    setIsUnlocking(true);
    setError('');
    
    try {
      if (credits > 0) {
        // Use free credit
        useCredit();
        setIsUnlocked(true);
      } else {
        // Use crypto payment
        await createSession();
        setIsUnlocked(true);
      }
    } catch (err) {
      setError(err.message || 'Failed to unlock trait');
    } finally {
      setIsUnlocking(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 85) return 'text-green-400';
    if (confidence >= 70) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getConfidenceText = (confidence) => {
    if (confidence >= 85) return 'High Confidence';
    if (confidence >= 70) return 'Moderate Confidence';
    return 'Low Confidence';
  };

  return (
    <div className="glass-effect rounded-lg p-6 space-y-4 hover:bg-white/20 transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-2">{trait.name}</h4>
          <p className="text-white/70 text-sm">{trait.description}</p>
        </div>
        <div className="ml-4">
          {isUnlocked ? (
            <Unlock className="w-5 h-5 text-green-400" />
          ) : (
            <Lock className="w-5 h-5 text-white/60" />
          )}
        </div>
      </div>

      {isUnlocked ? (
        <div className="space-y-3">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">Prediction:</span>
              <span className={`text-sm ${getConfidenceColor(trait.confidence)}`}>
                {getConfidenceText(trait.confidence)}
              </span>
            </div>
            <div className="text-xl font-bold text-white">{trait.prediction}</div>
            <div className="text-sm text-white/60 mt-2">
              Confidence: {trait.confidence}%
            </div>
          </div>
          
          <div className="text-xs text-white/50">
            Based on SNPs: {trait.snps.join(', ')}
          </div>
          
          <div className="flex items-center space-x-2 text-green-400">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Trait unlocked</span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="bg-white/5 rounded-lg p-4 border border-white/20">
            <div className="text-white/60 text-center">
              <Lock className="w-8 h-8 mx-auto mb-2 text-white/40" />
              <p className="text-sm">Unlock this trait to see your prediction</p>
            </div>
          </div>
          
          <button
            onClick={handleUnlock}
            disabled={isUnlocking}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
          >
            {isUnlocking ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 rounded-full animate-spin border-t-white"></div>
                <span>Unlocking...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span>
                  {credits > 0 ? 'Use Free Credit' : 'Unlock for $0.10'}
                </span>
              </>
            )}
          </button>
          
          {error && (
            <div className="flex items-center space-x-2 text-red-300 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TraitCard;