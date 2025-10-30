
import React from 'react';
import { Participant } from '../types';
import ParticipantTile from './ParticipantTile';

interface VideoGridProps {
  participants: Participant[];
  onPinParticipant: (id: string) => void;
}

const VideoGrid: React.FC<VideoGridProps> = ({ participants, onPinParticipant }) => {
  const pinnedParticipant = participants.find(p => p.isPinned);
  const otherParticipants = participants.filter(p => !p.isPinned);

  const gridClass = (count: number) => {
    if (count <= 1) return 'grid-cols-1';
    if (count <= 2) return 'grid-cols-2';
    if (count <= 4) return 'grid-cols-2';
    if (count <= 9) return 'grid-cols-3';
    return 'grid-cols-4';
  };

  if (pinnedParticipant) {
    return (
      <div className="flex h-full w-full gap-4">
        <div className="flex-1">
          <ParticipantTile participant={pinnedParticipant} onPin={() => onPinParticipant(pinnedParticipant.id)} isLarge={true} />
        </div>
        {otherParticipants.length > 0 && (
          <div className="w-1/4 h-full flex flex-col gap-2 overflow-y-auto">
            {otherParticipants.map(p => (
              <div key={p.id} className="aspect-video">
                <ParticipantTile participant={p} onPin={() => onPinParticipant(p.id)} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`grid w-full h-full gap-4 ${gridClass(participants.length)}`}>
      {participants.map(p => (
        <ParticipantTile key={p.id} participant={p} onPin={() => onPinParticipant(p.id)} />
      ))}
    </div>
  );
};

export default VideoGrid;
