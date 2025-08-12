import React, { useState } from 'react';
import { FileText, Calculator, TrendingUp, Info, Menu, X } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InvoiceGenerator from './components/InvoiceGenerator';
import ProductInfo from './components/ProductInfo';
import MarketingStrategy from './components/MarketingStrategy';
import DocumentLibrary from './components/DocumentLibrary';

export type ViewType = 'dashboard' | 'invoice' | 'product-info' | 'marketing' | 'documents';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'invoice':
        return <InvoiceGenerator />;
      case 'product-info':
        return <ProductInfo />;
      case 'marketing':
        return <MarketingStrategy />;
      case 'documents':
        return <DocumentLibrary />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          currentView={currentView}
          onNavigate={setCurrentView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <div className="p-6">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;