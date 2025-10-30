import React from 'react';

interface HomePageProps {
  onNavigateToLogin: () => void;
  onNavigateToSignUp: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigateToLogin, onNavigateToSignUp }) => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-4 px-8 sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10 border-b border-gray-800">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">MR. DANLADI</h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={onNavigateToLogin}
              className="text-white font-semibold py-2 px-4 rounded-lg transition-colors hover:bg-gray-800"
            >
              Log In
            </button>
            <button 
              onClick={onNavigateToSignUp}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Sign Up
            </button>
          </div>
        </nav>
      </header>
      
      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
                    Seamless Video Conferencing for a Connected World.
                </h2>
                <p className="text-xl text-gray-400 mb-12">
                    Experience crystal-clear audio and HD video meetings. Secure, reliable, and easy to use. Get started for free today.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <button 
                        onClick={onNavigateToSignUp}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition-transform hover:scale-105"
                    >
                        Get Started for Free
                    </button>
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

export default HomePage;