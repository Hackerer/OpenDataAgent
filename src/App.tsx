import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { RightPanel } from './components/RightPanel';
import { ArtifactViewer } from './components/ArtifactViewer';
import { MetricManagement } from './components/MetricManagement';
import { AlertManagement } from './components/AlertManagement';
import { AlertDetail } from './components/AlertDetail';
import { AlertOverviewDrawer } from './components/AlertOverviewDrawer';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [view, setView] = useState<'main' | 'metrics' | 'alerts' | 'alert-config'>('main');
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [overviewAlertId, setOverviewAlertId] = useState<string | null>(null);
  const [mode, setMode] = useState<'chat' | 'cowork'>('chat');
  const [activeArtifact, setActiveArtifact] = useState<string | null>(null);
  const [isNewChat, setIsNewChat] = useState(true);
  const [chatTitle, setChatTitle] = useState('');
  
  // Agent State for RightPanel Linkage
  const [agentStep, setAgentStep] = useState(0);
  const [agentStatus, setAgentStatus] = useState<'planning' | 'confirming' | 'executing' | 'completed'>('planning');

  const handleEditConfig = (id?: string) => {
    setSelectedAlertId(id || null);
    setView('alert-config');
  };

  const handleOverviewAlert = (id: string) => {
    setOverviewAlertId(id);
  };

  const handleStartRCA = (alertName: string, context: string) => {
    setOverviewAlertId(null);
    setIsNewChat(false);
    setChatTitle(`${alertName} 归因分析`);
    setMode('chat');
    setView('main');
    setAgentStep(0);
    setAgentStatus('planning');
  };

  const handleBackToAlerts = () => {
    setView('alerts');
  };

  const handleNewChat = () => {
    setIsNewChat(true);
    setMode('chat');
    setAgentStep(0);
    setAgentStatus('planning');
    setChatTitle('');
  };

  const handleSelectRecent = (title: string) => {
    setIsNewChat(false);
    setMode('chat');
    setChatTitle(title);
    if (title.includes('统计指标')) {
      setAgentStep(0);
      setAgentStatus('confirming');
    } else {
      setAgentStep(4);
      setAgentStatus('completed');
    }
  };

  const handleStartChat = (message?: string) => {
    setIsNewChat(false);
    setChatTitle(message || '新对话');
    setAgentStep(0);
    setAgentStatus('planning');
  };

  return (
    <div className="flex h-screen w-full bg-[#f8f9fa] font-sans text-gray-900 overflow-hidden selection:bg-black selection:text-white relative">
      {view === 'metrics' ? (
        <MetricManagement onBack={() => setView('main')} />
      ) : view === 'alerts' ? (
        <div className="flex-1 relative overflow-hidden">
          <AlertManagement 
            onBack={() => setView('main')} 
            onOverviewAlert={handleOverviewAlert}
            onEditConfig={handleEditConfig}
            onCreateAlert={() => handleEditConfig()}
          />
          
          {/* Overview Drawer Overlay */}
          <AnimatePresence>
            {overviewAlertId && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOverviewAlertId(null)}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
                />
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="absolute right-0 top-0 h-full w-[540px] bg-white z-50 shadow-[-20px_0_60px_rgba(0,0,0,0.1)]"
                >
                  <AlertOverviewDrawer 
                    alertId={overviewAlertId} 
                    onClose={() => setOverviewAlertId(null)} 
                    onAnalyze={handleStartRCA}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      ) : view === 'alert-config' ? (
        <AlertDetail 
          onBack={handleBackToAlerts} 
          alertId={selectedAlertId} 
        />
      ) : (
        <>
          <div className="flex-1 flex overflow-hidden">
            <Sidebar 
              mode={mode} 
              setMode={setMode} 
              onNewChat={handleNewChat}
              onSelectRecent={handleSelectRecent}
              onNavigateMetrics={() => setView('metrics')}
              onNavigateAlerts={() => setView('alerts')}
            />
            <ChatArea 
              isNewChat={isNewChat} 
              chatTitle={chatTitle}
              onStartChat={handleStartChat} 
              onStepUpdate={(step, status) => {
                setAgentStep(step);
                setAgentStatus(status as any);
              }}
            />
            <RightPanel 
              isNewChat={isNewChat}
              currentStep={agentStep}
              status={agentStatus}
            />
          </div>

          {activeArtifact && (
            <ArtifactViewer 
              type={activeArtifact} 
              onClose={() => setActiveArtifact(null)} 
            />
          )}

          <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
            <div className="bg-white/80 backdrop-blur-md border border-gray-100 px-3 py-1.5 rounded-full shadow-lg flex items-center gap-3 pointer-events-auto">
              <div className="flex items-center gap-1.5">
                 <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-[9px] font-bold text-gray-600 uppercase">System Active</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
