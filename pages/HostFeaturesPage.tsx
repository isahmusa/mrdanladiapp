import React from 'react';
import { Icon, IconName } from '../components/Icon';

interface HostFeaturesPageProps {
  onNavigateToDashboard: () => void;
  onStartMeeting: () => void;
}

const FeatureDetail: React.FC<{ icon: IconName; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start gap-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
    <div className="bg-gray-700 p-3 rounded-full mt-1 flex-shrink-0">
      <Icon icon={icon} className="w-6 h-6 text-blue-400" />
    </div>
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{children}</p>
    </div>
  </div>
);

const HostFeaturesPage: React.FC<HostFeaturesPageProps> = ({ onNavigateToDashboard, onStartMeeting }) => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Header */}
      <header className="py-4 px-8 sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10 border-b border-gray-800">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">MR. DANLADI</h1>
          <button onClick={onNavigateToDashboard} className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
            Back to Dashboard
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Master Your Meeting
          </h2>
          <p className="text-lg text-gray-400 mb-12">
            As a host, you have a powerful suite of tools at your fingertips to ensure your meetings are productive, engaging, and secure. Discover the features that put you in complete control.
          </p>
        </section>

        {/* Features Grid */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureDetail icon="participants" title="Participant Management">
                Mute individuals or all attendees at once to eliminate background noise. Remove participants if necessary to maintain a focused environment.
            </FeatureDetail>
            <FeatureDetail icon="record" title="Session Recording">
                Capture your meetings with one-click cloud recording. Easily review, share, and create transcripts for those who couldn't attend.
            </FeatureDetail>
            <FeatureDetail icon="viewfinderCircle" title="Spotlight Speaker">
                Pin a specific participant's video for all attendees to see. Ideal for presentations, keynote speakers, or interviews.
            </FeatureDetail>
             <FeatureDetail icon="userGroup" title="Breakout Rooms">
                Split participants into smaller groups for focused discussions and collaborative work. Bring everyone back to the main session seamlessly.
            </FeatureDetail>
            <FeatureDetail icon="lockClosed" title="Meeting Security">
                Enable a waiting room to screen participants before they join. Lock the meeting once it starts to prevent unexpected interruptions.
            </FeatureDetail>
            <FeatureDetail icon="chartBar" title="Polls & Q&A">
                Engage your audience with live polls and structured Q&A sessions. Gather real-time feedback and manage questions efficiently.
            </FeatureDetail>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-24">
            <h3 className="text-3xl font-bold mb-4">Ready to Lead?</h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Experience the power of hosting with Impact Communications. Start your next meeting with confidence.
            </p>
            <button
              onClick={onStartMeeting}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform hover:scale-105"
            >
              Host Your First Meeting
            </button>
        </section>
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

export default HostFeaturesPage;