import React, { useState, useEffect } from 'react';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import Chat from './components/Chat';
import Visualizations from './components/Visualizations';
import DocumentManager from './components/DocumentManager';
import Analytics from './components/Analytics';
import RightPanel from './components/RightPanel';
import { listDocuments } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('chat');
  const [documents, setDocuments] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const loadDocuments = async () => {
    try {
      const data = await listDocuments();
      setDocuments(data.documents || []);
    } catch (error) {
      console.error('Failed to load documents:', error);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleDocumentChange = () => {
    loadDocuments();
  };

  return (
    <div className="flex flex-col h-screen bg-[#060a12] text-[#f8fafc]">
      <Topbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        
        <div className="flex-1 flex overflow-hidden min-w-0">
          <div className="flex-1 flex flex-col overflow-hidden">
            {currentView === 'chat' && <Chat documents={documents} />}
            {currentView === 'visualize' && <Visualizations documents={documents} />}
            {currentView === 'docs' && (
              <DocumentManager 
                documents={documents} 
                onDocumentChange={handleDocumentChange} 
              />
            )}
            {currentView === 'analytics' && <Analytics documents={documents} />}
          </div>
          
          <RightPanel documents={documents} />
        </div>
      </div>
    </div>
  );
}

export default App;