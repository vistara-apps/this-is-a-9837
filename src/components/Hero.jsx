import React from 'react';
import { Sparkles, Zap, Shield } from 'lucide-react';

function Hero() {
  return (
    <section className="text-center py-12 sm:py-16 lg:py-20">
      <div className="animate-fade-in">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Unlock fun insights from your
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
            DNA
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Upload your genetic data and discover fascinating traits hidden in your genes. 
          From caffeine metabolism to hair color predictions - science made fun!
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="glass-effect rounded-lg p-6 text-center">
            <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Fast Analysis</h3>
            <p className="text-white/80 text-sm">Get results in seconds, not weeks</p>
          </div>
          
          <div className="glass-effect rounded-lg p-6 text-center">
            <Sparkles className="w-8 h-8 text-pink-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Fun Insights</h3>
            <p className="text-white/80 text-sm">Discover traits you never knew you had</p>
          </div>
          
          <div className="glass-effect rounded-lg p-6 text-center">
            <Shield className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Secure & Private</h3>
            <p className="text-white/80 text-sm">Your genetic data stays private</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;