import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { DNA, CreditCard, User } from 'lucide-react';
import { useUser } from '../context/UserContext';

function Header() {
  const { credits } = useUser();

  return (
    <header className="w-full p-4 sm:p-6">
      <div className="container mx-auto max-w-6xl">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DNA className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">Gene Genie</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 glass-effect rounded-lg px-3 py-2">
              <CreditCard className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">
                {credits} free analyses left
              </span>
            </div>
            
            <ConnectButton />
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;