import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Setup from './components/Setup';
import Dashboard from './components/Dashboard';
import ModuleList from './components/ModuleList';
import LessonViewer from './components/LessonViewer';
import Quiz from './components/Quiz';
import Progress from './components/Progress';
import StateInfo from './components/StateInfo';
import About from './components/About';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Simulation from './components/Simulation';
import Calculators from './components/Calculators';
import Flashcards from './components/Flashcards';
import PracticeExam from './components/PracticeExam';
import CareerPath from './components/CareerPath';
import { checkInactivityAndNotify, recordActivity } from './utils/emailReminder';

function WelcomeBackToast({ days, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 6000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <div className="welcome-back-toast">
      <div className="wbt-icon">👋</div>
      <div className="wbt-body">
        <strong>Welcome back!</strong>
        <p>You've been away for {days} day{days !== 1 ? 's' : ''}. A reminder email was sent to get you back on track.</p>
      </div>
      <button className="wbt-close" onClick={onDismiss}>✕</button>
    </div>
  );
}

function AppRouter() {
  const { currentView, userName, userEmail, setupComplete, isAuthenticated } = useApp();
  const [welcomeBack, setWelcomeBack] = useState(null);

  useEffect(() => {
    if (!setupComplete || !userEmail) {
      recordActivity();
      return;
    }
    checkInactivityAndNotify(userEmail, userName).then(result => {
      if (result.sent) setWelcomeBack(result.days);
    });
  }, [setupComplete]);

  const isAuthView = currentView === 'login' || currentView === 'signup';

  const renderView = () => {
    if (!isAuthenticated && !isAuthView) return <Login />;
    switch (currentView) {
      case 'login':      return <Login />;
      case 'signup':     return <SignUp />;
      case 'home':       return <Home />;
      case 'setup':      return <Setup />;
      case 'dashboard':  return <Dashboard />;
      case 'module':     return <ModuleList />;
      case 'lesson':     return <LessonViewer />;
      case 'quiz':       return <Quiz />;
      case 'progress':   return <Progress />;
      case 'state-info': return <StateInfo />;
      case 'about':      return <About />;
      case 'simulation':    return <Simulation />;
      case 'calculators':   return <Calculators />;
      case 'flashcards':    return <Flashcards />;
      case 'practice-exam': return <PracticeExam />;
      case 'career-path':   return <CareerPath />;
      default:              return <Home />;
    }
  };

  return (
    <div className="app">
      {!isAuthView && <Navbar />}
      <main className={isAuthView ? '' : 'main-content'}>
        {renderView()}
      </main>
      {welcomeBack !== null && (
        <WelcomeBackToast days={welcomeBack} onDismiss={() => setWelcomeBack(null)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
