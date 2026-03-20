import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { Schedule } from './pages/Schedule';
import { Reports } from './pages/Reports';
import { Coaches } from './pages/Coaches';
import { ClassDetails } from './pages/ClassDetails';
import { Login } from './pages/Login';
import { ParentDashboard } from './pages/ParentDashboard';
import { ParentProfile } from './pages/ParentProfile';
import { ParentGrowth } from './pages/ParentGrowth';
import { ParentClasses } from './pages/ParentClasses';
import { ParentNotifications } from './pages/ParentNotifications';
import { ParentBottomNav } from './components/ParentBottomNav';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('token'));
  const [userRole, setUserRole] = useState<'coach' | 'parent'>(() => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        return user.role?.toLowerCase() === 'parent' ? 'parent' : 'coach';
      }
    } catch(e) { /* ignore */ }
    return 'coach';
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [parentTab, setParentTab] = useState('home');
  const [currentView, setCurrentView] = useState<{type: 'tabs' | 'class_details' | 'student_report', data?: any}>({ type: 'tabs' });

  if (!isLoggedIn) {
    return <Login onLogin={(role) => {
      setUserRole(role);
      setIsLoggedIn(true);
    }} />;
  }

  if (userRole === 'parent') {
    return (
      <div className="min-h-screen pb-32">
        <AnimatePresence mode="wait">
          {parentTab === 'home' ? (
            <motion.div
              key="parent_home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ParentDashboard 
                onNavigateToClasses={() => setParentTab('classes')} 
                onNavigateToNotifications={() => setParentTab('notifications')}
                onNavigateToGrowth={() => setParentTab('growth')}
              />
            </motion.div>
          ) : parentTab === 'notifications' ? (
            <motion.div
              key="parent_notifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ParentNotifications onBack={() => setParentTab('home')} />
            </motion.div>
          ) : parentTab === 'classes' ? (
            <motion.div
              key="parent_classes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ParentClasses onBack={() => setParentTab('home')} />
            </motion.div>
          ) : parentTab === 'growth' ? (
            <motion.div
              key="parent_growth"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ParentGrowth onBack={() => setParentTab('home')} />
            </motion.div>
          ) : parentTab === 'profile' ? (
            <motion.div
              key="parent_profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ParentProfile 
                onBack={() => setParentTab('home')}
                onLogout={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  setIsLoggedIn(false);
                  setUserRole('coach');
                  setParentTab('home');
                }} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="parent_placeholder"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="min-h-screen bg-[#ddffe2] dark:bg-emerald-950 flex items-center justify-center"
            >
              <p className="text-on-surface-variant font-bold">该功能正在开发中</p>
            </motion.div>
          )}
        </AnimatePresence>
        <ParentBottomNav activeTab={parentTab} onChange={setParentTab} />
      </div>
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onOpenClass={(data) => setCurrentView({ type: 'class_details', data })} />;
      case 'students': return <Students onOpenReport={() => setCurrentView({ type: 'student_report' })} />;
      case 'schedule': return <Schedule onOpenClass={(data) => setCurrentView({ type: 'class_details', data })} />;
      case 'coaches': return <Coaches />;
      default: return <Dashboard onOpenClass={(data) => setCurrentView({ type: 'class_details', data })} />;
    }
  };

  return (
    <div className="min-h-screen pb-32">
      <TopBar 
        onBack={currentView.type !== 'tabs' ? () => setCurrentView({ type: 'tabs' }) : undefined} 
        onLogout={() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setIsLoggedIn(false);
          setUserRole('coach');
        }}
      />
      
      <main className="pt-24 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {currentView.type === 'tabs' ? (
            <motion.div
              key="tabs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderTab()}
            </motion.div>
          ) : currentView.type === 'class_details' ? (
            <motion.div
              key="class_details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <ClassDetails data={currentView.data} />
            </motion.div>
          ) : (
            <motion.div
              key="student_report"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Reports />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {currentView.type === 'tabs' && (
        <BottomNav activeTab={activeTab} onChange={setActiveTab} />
      )}
    </div>
  );
}