import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';
import HostFeaturesPage from './pages/HostFeaturesPage';
import MeetingPage from './pages/MeetingPage';

type Page = 'home' | 'login' | 'signup' | 'dashboard' | 'host-features' | 'meeting';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [meetingId, setMeetingId] = useState<string | null>(null);
  const [pendingMeetingId, setPendingMeetingId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');

  // On initial load, check the URL hash for a meeting ID
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#meet=')) {
      const idFromUrl = hash.substring(6); // length of '#meet='
      if (idFromUrl) {
        setPendingMeetingId(idFromUrl);
        // If there's a meeting link, we should prompt for login
        navigate('login');
      }
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  const generateMeetingId = () => {
    const part1 = Math.random().toString(36).substring(2, 5);
    const part2 = Math.random().toString(36).substring(2, 5);
    const part3 = Math.random().toString(36).substring(2, 5);
    return `${part1}-${part2}-${part3}`;
  };

  const handleStartMeeting = () => {
    const newMeetingId = generateMeetingId();
    setMeetingId(newMeetingId);
    navigate('meeting');
  };
  
  const handleJoinMeeting = (id: string) => {
    if (id.trim()) {
        setMeetingId(id.trim());
        navigate('meeting');
    } else {
        alert("Please enter a valid Meeting ID.");
    }
  };

  const handleLeaveMeeting = () => {
    setMeetingId(null);
    if (window.location.hash) {
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
    }
    navigate('dashboard');
  };

  const handleLogout = () => {
    setUserName('');
    navigate('home');
  };
  
  const handleSuccessfulAuth = (name: string) => {
    setUserName(name);
    if (pendingMeetingId) {
      handleJoinMeeting(pendingMeetingId);
      setPendingMeetingId(null); 
    } else {
      navigate('dashboard');
    }
  };


  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigateToLogin={() => navigate('login')} onNavigateToSignUp={() => navigate('signup')} />;
      case 'login':
        return <LoginPage onLogin={(email) => handleSuccessfulAuth(email.split('@')[0])} onNavigateToSignUp={() => navigate('signup')} />;
      case 'signup':
        return <SignUpPage onSignUp={handleSuccessfulAuth} onNavigateToLogin={() => navigate('login')} />;
      case 'dashboard':
        return <DashboardPage userName={userName} onStartMeeting={handleStartMeeting} onJoinMeeting={handleJoinMeeting} onLearnMore={() => navigate('host-features')} onLogout={handleLogout} />;
      case 'host-features':
        return <HostFeaturesPage onNavigateToDashboard={() => navigate('dashboard')} onStartMeeting={handleStartMeeting} />;
      case 'meeting':
        return <MeetingPage meetingId={meetingId!} onLeaveMeeting={handleLeaveMeeting} />;
      default:
        return <HomePage onNavigateToLogin={() => navigate('login')} onNavigateToSignUp={() => navigate('signup')} />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {renderPage()}
    </div>
  );
};

export default App;