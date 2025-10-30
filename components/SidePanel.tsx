
import React from 'react';
import { Participant, ChatMessage } from '../types';
import ParticipantsPanel from './ParticipantsPanel';
import ChatPanel from './ChatPanel';
import { Icon } from './Icon';

interface SidePanelProps {
  isOpen: boolean;
  activeTab: 'participants' | 'chat';
  setActiveTab: (tab: 'participants' | 'chat') => void;
  participants: Participant[];
  chatMessages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

const SidePanel: React.FC<SidePanelProps> = ({
  isOpen,
  activeTab,
  setActiveTab,
  participants,
  chatMessages,
  onSendMessage,
}) => {
  return (
    <div
      className={`flex flex-col bg-gray-800 transition-all duration-300 ease-in-out ${
        isOpen ? 'w-full md:w-80' : 'w-0'
      } overflow-hidden`}
    >
      <div className="flex-shrink-0 border-b border-gray-700">
        <div className="flex">
          <button
            onClick={() => setActiveTab('participants')}
            className={`flex-1 p-3 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'participants' ? 'bg-gray-700/50 text-white' : 'text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Icon icon="participants" className="w-5 h-5" />
            Participants ({participants.length})
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 p-3 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'chat' ? 'bg-gray-700/50 text-white' : 'text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Icon icon="chat" className="w-5 h-5" />
            Chat
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'participants' ? (
          <ParticipantsPanel participants={participants} />
        ) : (
          <ChatPanel messages={chatMessages} onSendMessage={onSendMessage} />
        )}
      </div>
    </div>
  );
};

export default SidePanel;
