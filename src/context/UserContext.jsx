import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [credits, setCredits] = useState(3); // Start with 3 free credits
  const [analyses, setAnalyses] = useState([]);

  const useCredit = () => {
    setCredits(prev => Math.max(0, prev - 1));
  };

  const addCredits = (amount) => {
    setCredits(prev => prev + amount);
  };

  const addAnalysis = (analysis) => {
    setAnalyses(prev => [analysis, ...prev]);
  };

  const value = {
    credits,
    analyses,
    useCredit,
    addCredits,
    addAnalysis,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}