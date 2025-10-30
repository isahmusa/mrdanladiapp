import React, { useState, useEffect, useRef } from 'react';
import { Participant, ChatMessage } from '../types';
import VideoGrid from '../components/VideoGrid';
import ControlBar from '../components/ControlBar';
import SidePanel from '../components/SidePanel';
import { Icon } from '../components/Icon';

// --- MOCK DATA AND FUNCTIONAL HOOK ---

const useMeeting = () => {
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    
    const localStreamRef = useRef<MediaStream | null>(null);
    const screenStreamRef = useRef<MediaStream | null>(null);
    const localUserRef = useRef<Participant | null>(null);
    // Fix: Use ReturnType<typeof setTimeout> for browser compatibility instead of NodeJS.Timeout.
    const reactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Get local media stream on component mount
    useEffect(() => {
        const getMedia = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                localStreamRef.current = stream;

                const localParticipant: Participant = {
                    id: 'local',
                    name: 'You (Host)',
                    isHost: true,
                    isMuted: false,
                    isCameraOff: false,
                    stream: stream,
                };
                localUserRef.current = localParticipant;
                
                setParticipants([localParticipant]);

            } catch (err) {
                console.error("Error accessing media devices.", err);
                alert("Could not access camera and microphone. Please allow permissions and refresh the page.");
                const localParticipant: Participant = {
                    id: 'local',
                    name: 'You (Host)',
                    isHost: true,
                    isMuted: true,
                    isCameraOff: true,
                };
                localUserRef.current = localParticipant;
                setParticipants([localParticipant]);
            }
        };
        getMedia();

        // Cleanup: stop all tracks when the component unmounts
        return () => {
            localStreamRef.current?.getTracks().forEach(track => track.stop());
            screenStreamRef.current?.getTracks().forEach(track => track.stop());
            if (reactionTimeoutRef.current) {
                clearTimeout(reactionTimeoutRef.current);
            }
        };
    }, []);

    const localUser = participants.find(p => p.id === 'local');

    const toggleMute = () => {
        const stream = localStreamRef.current;
        if (!stream) return;
        const audioTrack = stream.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, isMuted: !audioTrack.enabled } : p));
        }
    };

    const toggleCamera = () => {
        const stream = localStreamRef.current;
        if (!stream) return;
        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, isCameraOff: !videoTrack.enabled } : p));
        }
    };
    
    const toggleScreenShare = async () => {
        const localParticipant = participants.find(p => p.id === 'local');
        if (!localParticipant || !localStreamRef.current) return;
    
        if (!localParticipant.isSharingScreen) {
            try {
                const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
                screenStreamRef.current = screenStream;
                const screenTrack = screenStream.getVideoTracks()[0];
    
                setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, isSharingScreen: true, stream: screenStream } : p));
    
                // Listen for when the user stops sharing via the browser's native UI
                screenTrack.onended = () => {
                    screenStreamRef.current?.getTracks().forEach(track => track.stop());
                    screenStreamRef.current = null;
                    setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, isSharingScreen: false, stream: localStreamRef.current! } : p));
                };
            } catch (err) {
                console.error("Screen share failed:", err);
            }
        } else {
            // User clicked our "Stop Share" button
            screenStreamRef.current?.getTracks().forEach(track => track.stop());
            screenStreamRef.current = null;
            setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, isSharingScreen: false, stream: localStreamRef.current! } : p));
        }
    };

    const addChatMessage = (message: string) => {
        if (!localUser) return;
        const newMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            senderId: localUser.id,
            senderName: localUser.name,
            message,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setChatMessages(prev => [...prev, newMessage]);
    };

    const pinParticipant = (participantId: string) => {
        const isAlreadyPinned = participants.find(p => p.id === participantId)?.isPinned;
        setParticipants(prev => prev.map(p => ({
            ...p,
            isPinned: p.id === participantId ? !isAlreadyPinned : false
        })));
    };

    const sendReaction = (emoji: string) => {
        if (reactionTimeoutRef.current) {
            clearTimeout(reactionTimeoutRef.current);
        }

        setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, reaction: emoji } : p));

        reactionTimeoutRef.current = setTimeout(() => {
            setParticipants(prev => prev.map(p => p.id === 'local' ? { ...p, reaction: undefined } : p));
            reactionTimeoutRef.current = null;
        }, 3000); // Reaction disappears after 3 seconds
    };

    return {
        participants,
        chatMessages,
        localUser,
        actions: { toggleMute, toggleCamera, addChatMessage, toggleScreenShare, pinParticipant, sendReaction }
    };
};

// --- MAIN COMPONENT ---
interface MeetingPageProps {
    meetingId: string;
    onLeaveMeeting: () => void;
}

const MeetingPage: React.FC<MeetingPageProps> = ({ meetingId, onLeaveMeeting }) => {
    const [sidePanelOpen, setSidePanelOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'participants' | 'chat'>('participants');
    const [isCopied, setIsCopied] = useState(false);
    const { participants, chatMessages, localUser, actions } = useMeeting();

    const handleCopyLink = () => {
        const link = `${window.location.origin}${window.location.pathname}#meet=${meetingId}`;
        navigator.clipboard.writeText(link).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    };

    if (!localUser) {
        return <div className="flex h-screen items-center justify-center">Initializing...</div>;
    }

    const toggleSidePanel = (tab: 'participants' | 'chat') => {
        if (sidePanelOpen && activeTab === tab) {
            setSidePanelOpen(false);
        } else {
            setActiveTab(tab);
            setSidePanelOpen(true);
        }
    };
    
    return (
        <div className="flex h-screen flex-col bg-gray-900">
            <header className="p-4 bg-gray-900/80 backdrop-blur-sm flex justify-between items-center">
                <h1 className="text-xl font-bold">MR. DANLADI</h1>
                <div className="flex items-center gap-4 bg-gray-800 p-2 rounded-lg">
                    <span className="text-sm font-mono text-gray-300">ID: {meetingId}</span>
                    <button onClick={handleCopyLink} className="flex items-center gap-2 text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md transition-colors">
                        <Icon icon="copy" className="w-4 h-4" />
                        {isCopied ? 'Copied!' : 'Copy Link'}
                    </button>
                </div>
            </header>
            <main className="flex flex-1 overflow-hidden">
                <div className="flex-1 flex flex-col p-4">
                    <VideoGrid participants={participants} onPinParticipant={actions.pinParticipant} />
                </div>
                <SidePanel 
                    isOpen={sidePanelOpen} 
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    participants={participants}
                    chatMessages={chatMessages}
                    onSendMessage={actions.addChatMessage}
                />
            </main>
            <ControlBar
                localUser={localUser}
                onToggleMute={actions.toggleMute}
                onToggleCamera={actions.toggleCamera}
                onToggleScreenShare={actions.toggleScreenShare}
                onToggleParticipants={() => toggleSidePanel('participants')}
                onToggleChat={() => toggleSidePanel('chat')}
                onSendReaction={actions.sendReaction}
                onLeave={onLeaveMeeting}
            />
        </div>
    );
};

export default MeetingPage;