import React, { createContext, useContext, useState, useEffect } from 'react';
import { sendWelcomeEmail } from '../utils/emailReminder';
import { statesList } from '../data/states';

const AppContext = createContext(null);

const AUTH_ACCOUNTS_KEY = 'realestate_auth_accounts';
const AUTH_SESSION_KEY = 'realestate_auth_session';

const userDataKey = (email) => `realestate_data_${email}`;

const defaultState = {
  userName: '',
  userEmail: '',
  selectedState: null,
  completedLessons: [],
  quizScores: {},
  totalPoints: 0,
  currentView: 'home',
  currentModule: null,
  currentLesson: null,
  currentQuiz: null,
  setupComplete: false
};

function getInitialView() {
  try {
    const session = localStorage.getItem(AUTH_SESSION_KEY);
    return session ? 'home' : 'login';
  } catch {
    return 'login';
  }
}

export function AppProvider({ children }) {
  const [authSession, setAuthSession] = useState(() => {
    try {
      const s = localStorage.getItem(AUTH_SESSION_KEY);
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  const [state, setState] = useState(() => {
    try {
      const session = localStorage.getItem(AUTH_SESSION_KEY);
      if (!session) return { ...defaultState, currentView: 'login' };
      const { email } = JSON.parse(session);
      const stored = localStorage.getItem(userDataKey(email));
      const saved = stored ? JSON.parse(stored) : {};
      return { ...defaultState, ...saved, currentView: saved.setupComplete ? 'dashboard' : 'home' };
    } catch {
      return { ...defaultState, currentView: 'login' };
    }
  });

  useEffect(() => {
    try {
      if (authSession?.email) {
        localStorage.setItem(userDataKey(authSession.email), JSON.stringify(state));
      }
    } catch {}
  }, [state]);

  const navigate = (view, extras = {}) => {
    setState(prev => ({ ...prev, currentView: view, ...extras }));
    window.scrollTo(0, 0);
  };

  const completeLesson = (moduleId, lessonId) => {
    const key = `${moduleId}::${lessonId}`;
    setState(prev => {
      if (prev.completedLessons.includes(key)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, key],
        totalPoints: prev.totalPoints + 50
      };
    });
  };

  const saveQuizScore = (quizId, score, total) => {
    setState(prev => {
      const existing = prev.quizScores[quizId];
      const pct = Math.round((score / total) * 100);
      const isNew = !existing;
      const isHigher = existing && pct > existing.pct;
      const pointsEarned = isNew ? Math.round(pct) : isHigher ? Math.round(pct - existing.pct) : 0;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [quizId]: { score, total, pct, date: new Date().toISOString() }
        },
        totalPoints: prev.totalPoints + pointsEarned
      };
    });
  };

  const addPoints = (pts) => {
    setState(prev => ({ ...prev, totalPoints: prev.totalPoints + pts }));
  };

  const completeSetup = (userName, stateId, userEmail = '') => {
    setState(prev => ({
      ...prev,
      userName,
      userEmail,
      selectedState: stateId,
      setupComplete: true,
      currentView: 'dashboard'
    }));
    if (userEmail) {
      const stateName = statesList.find(s => s.id === stateId)?.name || stateId;
      sendWelcomeEmail(userEmail, userName, stateName);
    }
  };

  const saveEmail = (userEmail) => {
    setState(prev => ({ ...prev, userEmail }));
  };

  const resetProgress = () => {
    setState({ ...defaultState, currentView: 'home' });
    if (authSession?.email) localStorage.removeItem(userDataKey(authSession.email));
  };

  const signUp = (name, email, password) => {
    try {
      const accounts = JSON.parse(localStorage.getItem(AUTH_ACCOUNTS_KEY) || '[]');
      if (accounts.find(a => a.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'An account with this email already exists.' };
      }
      accounts.push({ name, email: email.toLowerCase(), password });
      localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
      const session = { name, email: email.toLowerCase() };
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
      setAuthSession(session);
      setState(prev => ({ ...prev, currentView: 'home' }));
      return { success: true };
    } catch {
      return { success: false, error: 'Something went wrong. Please try again.' };
    }
  };

  const login = (email, password) => {
    try {
      const accounts = JSON.parse(localStorage.getItem(AUTH_ACCOUNTS_KEY) || '[]');
      const account = accounts.find(
        a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
      );
      if (!account) {
        return { success: false, error: 'Invalid email or password.' };
      }
      const session = { name: account.name, email: account.email };
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
      setAuthSession(session);
      const stored = localStorage.getItem(userDataKey(account.email));
      const savedState = stored ? JSON.parse(stored) : {};
      setState({ ...defaultState, ...savedState, currentView: savedState.setupComplete ? 'dashboard' : 'home' });
      return { success: true };
    } catch {
      return { success: false, error: 'Something went wrong. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    setAuthSession(null);
    setState({ ...defaultState, currentView: 'login' });
  };

  const isLessonComplete = (moduleId, lessonId) =>
    state.completedLessons.includes(`${moduleId}::${lessonId}`);

  const getModuleProgress = (moduleId, lessons) => {
    const done = lessons.filter(l => isLessonComplete(moduleId, l.id)).length;
    return { done, total: lessons.length, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0 };
  };

  const isRajiv = state.userName.trim().toLowerCase() === 'rajiv kolagani';

  return (
    <AppContext.Provider value={{
      ...state,
      authSession,
      isAuthenticated: !!authSession,
      navigate,
      addPoints,
      completeLesson,
      saveQuizScore,
      completeSetup,
      saveEmail,
      resetProgress,
      signUp,
      login,
      logout,
      isLessonComplete,
      getModuleProgress,
      isRajiv
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
