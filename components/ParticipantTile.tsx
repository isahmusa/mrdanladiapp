import React, { useEffect, useRef } from 'react';
import { Participant } from '../types';
import { Icon } from './Icon';

interface ParticipantTileProps {
  participant: Participant;
  isLarge?: boolean;
  onPin: () => void;
}

const ParticipantTile: React.FC<ParticipantTileProps> = ({ participant, isLarge = false, onPin }) => {
  const { name, isMuted, isCameraOff, isSharingScreen, isPinned, stream, reaction } = participant;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="relative w-full h-full bg-gray-800 rounded-lg overflow-hidden group flex items-center justify-center">
      {/* Video Element: Plays camera or screen share stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={participant.id === 'local'}
        className={`w-full h-full object-contain bg-black transition-opacity duration-300 ${ (isCameraOff && !isSharingScreen) ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Avatar (visible when camera is off and not sharing) */}
      <div className={`absolute transition-opacity duration-300 ${ (isCameraOff && !isSharingScreen) ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold">{name.charAt(0)}</span>
        </div>
      </div>
      
      {/* Presenting Overlay (visible when sharing screen) */}
      {isSharingScreen && (
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4 backdrop-blur-sm">
            <Icon icon="screenShare" className="w-12 h-12 mb-2" />
            <p className="font-semibold text-lg">{name} is presenting</p>
        </div>
      )}

      {/* Reaction Animation */}
      {reaction && (
        <div key={Date.now()} className="absolute z-20 inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-6xl animate-float-up" style={{ textShadow: '0 0 15px rgba(0,0,0,0.5)' }}>
            {reaction}
          </div>
        </div>
      )}

      {/* Name and Mute Status Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent z-10">
        <div className="flex items-center justify-between">
            <span className="text-sm font-medium drop-shadow-md">{name}</span>
            {isMuted && <Icon icon="micOff" className="w-5 h-5 text-red-500" />}
        </div>
      </div>
      
      {/* Pin button */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button onClick={onPin} className={`p-2 rounded-full ${isPinned ? 'bg-blue-600 text-white' : 'bg-black/50 hover:bg-black/80'}`}>
          <Icon icon={isPinned ? 'pinFilled' : 'pin'} className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ParticipantTile;