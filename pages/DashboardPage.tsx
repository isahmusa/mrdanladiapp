import React, { useState } from 'react';

interface DashboardPageProps {
  userName: string;
  onStartMeeting: () => void;
  onJoinMeeting: (id: string) => void;
  onLearnMore: () => void;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ userName, onStartMeeting, onJoinMeeting, onLearnMore, onLogout }) => {
  const [meetingIdInput, setMeetingIdInput] = useState('');

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJoinMeeting(meetingIdInput);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-4 px-8 sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10 border-b border-gray-800">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">MR. DANLADI</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-300">Welcome, {userName}!</span>
            <button 
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Log Out
            </button>
          </div>
        </nav>
      </header>
      
      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
                    Start or Join a Meeting
                </h2>
                <p className="text-xl text-gray-400 mb-12">
                    Connect with your team, host a webinar, or catch up with friends.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button 
                        onClick={onStartMeeting}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition-transform hover:scale-105 w-full sm:w-auto"
                    >
                        Start an Instant Meeting
                    </button>
                    <button
                        onClick={onLearnMore}
                        className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-10 rounded-lg text-lg transition-transform hover:scale-105 w-full sm:w-auto"
                    >
                        Learn About Host Features
                    </button>
                </div>

                {/* Join Meeting Section */}
                <div className="mt-16 max-w-lg mx-auto">
                    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4">Or join a meeting</h3>
                        <form onSubmit={handleJoinSubmit} className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="text"
                                value={meetingIdInput}
                                onChange={(e) => setMeetingIdInput(e.target.value)}
                                placeholder="Enter Meeting ID"
                                className="flex-grow bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center sm:text-left"
                            />
                            <button
                                type="submit"
                                className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </main>

       {/* Footer */}
      <footer className="bg-gray-800/50 mt-20 py-8 px-4">
        <div className="container mx-auto text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} MR. DANLADI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default DashboardPage;