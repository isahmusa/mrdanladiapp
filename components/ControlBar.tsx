import React, { useState, useRef, useEffect } from 'react';
import { Participant } from '../types';
import { Icon } from './Icon';

interface ControlBarProps {
  localUser: Participant;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  onToggleScreenShare: () => void;
  onToggleParticipants: () => void;
  onToggleChat: () => void;
  onSendReaction: (emoji: string) => void;
  onLeave: () => void;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string; text: string }> = ({ onClick, children, className, text }) => (
    <div className="flex flex-col items-center">
        <button
        onClick={onClick}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${className}`}
        >
        {children}
        </button>
        <span className="text-xs mt-1 text-gray-300">{text}</span>
    </div>
);

const REACTIONS = ['👏', '👍', '❤️', '🎉', '😂', '👋'];

const ControlBar: React.FC<ControlBarProps> = ({
  localUser,
  onToggleMute,
  onToggleCamera,
  onToggleScreenShare,
  onToggleParticipants,
  onToggleChat,
  onSendReaction,
  onLeave,
}) => {
  const [showReactions, setShowReactions] = useState(false);
  const reactionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (reactionsRef.current && !reactionsRef.current.contains(event.target as Node)) {
        setShowReactions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleReactionClick = (emoji: string) => {
    onSendReaction(emoji);
    setShowReactions(false);
  };

  return (
    <div className="p-4 bg-gray-900/80 backdrop-blur-sm">
      <div className="flex justify-center items-center gap-4">
        <ControlButton
          onClick={onToggleMute}
          className={localUser.isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}
          text={localUser.isMuted ? 'Unmute' : 'Mute'}
        >
          <Icon icon={localUser.isMuted ? 'micOff' : 'micOn'} className="w-6 h-6" />
        </ControlButton>
        <ControlButton
          onClick={onToggleCamera}
          className={localUser.isCameraOff ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}
          text={localUser.isCameraOff ? 'Start Video' : 'Stop Video'}
        >
          <Icon icon={localUser.isCameraOff ? 'cameraOff' : 'cameraOn'} className="w-6 h-6" />
        </ControlButton>
        <ControlButton
          onClick={onToggleScreenShare}
          className={localUser.isSharingScreen ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'}
          text={localUser.isSharingScreen ? 'Stop Share' : 'Share Screen'}
        >
          <Icon icon="screenShare" className="w-6 h-6" />
        </ControlButton>
        
        <div className="w-px h-8 bg-gray-600 mx-4"></div>

        <ControlButton
          onClick={onToggleParticipants}
          className="bg-gray-700 hover:bg-gray-600"
          text="Participants"
        >
          <Icon icon="participants" className="w-6 h-6" />
        </ControlButton>
        <ControlButton
          onClick={onToggleChat}
          className="bg-gray-700 hover:bg-gray-600"
          text="Chat"
        >
          <Icon icon="chat" className="w-6 h-6" />
        </ControlButton>

        <div className="relative" ref={reactionsRef}>
          <ControlButton
            onClick={() => setShowReactions(prev => !prev)}
            className="bg-gray-700 hover:bg-gray-600"
            text="Reactions"
          >
            <Icon icon="smiley" className="w-6 h-6" />
          </ControlButton>
          {showReactions && (
            <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 bg-gray-700 rounded-full p-2 flex gap-2 shadow-lg">
              {REACTIONS.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => handleReactionClick(emoji)}
                  className="text-2xl p-2 rounded-full hover:bg-gray-600 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-8 bg-gray-600 mx-4"></div>

        <ControlButton
          onClick={onLeave}
          className="bg-red-500 hover:bg-red-600"
          text="Leave"
        >
          <Icon icon="endCall" className="w-6 h-6" />
        </ControlButton>
      </div>
    </div>
  );
};

export default ControlBar;