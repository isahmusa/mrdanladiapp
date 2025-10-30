export interface Participant {
  id: string;
  name: string;
  isHost?: boolean;
  isMuted: boolean;
  isCameraOff: boolean;
  isSharingScreen?: boolean;
  isPinned?: boolean;
  stream?: MediaStream;
  reaction?: string;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    senderName: string;
    message: string;
    timestamp: string;
}