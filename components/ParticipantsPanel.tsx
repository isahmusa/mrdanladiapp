
import React from 'react';
import { Participant } from '../types';
import { Icon } from './Icon';

interface ParticipantsPanelProps {
  participants: Participant[];
}

const ParticipantItem: React.FC<{ participant: Participant }> = ({ participant }) => (
  <div className="flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-md">
    <span className="text-sm font-medium">{participant.name} {participant.isHost ? '(Host)' : ''}</span>
    <div className="flex items-center gap-3">
      <Icon icon={participant.isMuted ? 'micOff' : 'micOn'} className={`w-5 h-5 ${participant.isMuted ? 'text-red-500' : 'text-gray-400'}`} />
      <Icon icon={participant.isCameraOff ? 'cameraOff' : 'cameraOn'} className={`w-5 h-5 ${participant.isCameraOff ? 'text-red-500' : 'text-gray-400'}`} />
    </div>
  </div>
);

const ParticipantsPanel: React.FC<ParticipantsPanelProps> = ({ participants }) => {
  return (
    <div className="p-2">
      <h3 className="text-lg font-semibold p-2">Participants</h3>
      <div className="flex flex-col gap-1">
        {participants.map(p => (
          <ParticipantItem key={p.id} participant={p} />
        ))}
      </div>
    </div>
  );
};

export default ParticipantsPanel;
