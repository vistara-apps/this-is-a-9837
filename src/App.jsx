import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FileUpload from './components/FileUpload';
import AnalysisResults from './components/AnalysisResults';
import { UserProvider } from './context/UserContext';

function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (file) => {
    setUploadedFile(file);
    setIsAnalyzing(true);
    
    // Simulate analysis processing
    setTimeout(() => {
      const mockAnalysis = {
        id: Date.now(),
        fileName: file.name,
        snpsFound: 15,
        availableTraits: [
          {
            id: 1,
            name: 'Hair Color',
            description: 'Genetic predisposition for hair pigmentation',
            confidence: 87,
            prediction: 'Dark Brown',
            snps: ['rs12913832', 'rs1393350'],
            locked: false
          },
          {
            id: 2,
            name: 'Caffeine Metabolism',
            description: 'How quickly your body processes caffeine',
            confidence: 92,
            prediction: 'Fast Metabolizer',
            snps: ['rs762551'],
            locked: false
          },
          {
            id: 3,
            name: 'Muscle Fiber Type',
            description: 'Genetic tendency for fast-twitch vs slow-twitch muscle fibers',
            confidence: 78,
            prediction: 'Balanced (Mixed)',
            snps: ['rs1815739'],
            locked: false
          },
          {
            id: 4,
            name: 'Alcohol Tolerance',
            description: 'Genetic factors affecting alcohol metabolism',
            confidence: 85,
            prediction: 'Moderate Tolerance',
            snps: ['rs671', 'rs1229984'],
            locked: true
          },
          {
            id: 5,
            name: 'Taste Sensitivity',
            description: 'Genetic predisposition to taste certain compounds',
            confidence: 91,
            prediction: 'High Sensitivity',
            snps: ['rs713598', 'rs1726866'],
            locked: true
          },
          {
            id: 6,
            name: 'Sleep Chronotype',
            description: 'Genetic tendency to be a morning person or night owl',
            confidence: 76,
            prediction: 'Evening Type',
            snps: ['rs934945', 'rs1801260'],
            locked: true
          }
        ],
        createdAt: new Date().toISOString()
      };
      
      setAnalysisData(mockAnalysis);
      setIsAnalyzing(false);
    }, 3000);
  };

  const resetAnalysis = () => {
    setUploadedFile(null);
    setAnalysisData(null);
    setIsAnalyzing(false);
  };

  return (
    <UserProvider>
      <div className="min-h-screen gradient-bg">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {!uploadedFile && !analysisData && !isAnalyzing && (
            <>
              <Hero />
              <FileUpload onFileUpload={handleFileUpload} />
            </>
          )}
          
          {(isAnalyzing || analysisData) && (
            <AnalysisResults 
              isAnalyzing={isAnalyzing}
              analysisData={analysisData}
              onReset={resetAnalysis}
            />
          )}
        </main>
      </div>
    </UserProvider>
  );
}

export default App;