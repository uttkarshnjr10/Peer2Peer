import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { VideoPlayer } from "../components/VideoPlayer";
import { useWebRTC } from "../hooks/useWebRTC";
import { useChat } from "../hooks/useChat";
import Chat from "../components/Chat";
import Lobby from "../components/Lobby"; 

function Room() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const {
    myStream,
    peers,
    isMuted,
    isVideoOff,
    isJoined, 
    joinRoom, 
    toggleMic,
    toggleCam,
    leaveRoom,
  } = useWebRTC(roomId);

  const { messages, sendMessage } = useChat(roomId);

  const handleEndCall = () => {
    leaveRoom();
    navigate("/");
  };

  if (!isJoined) {
    return (
      <Lobby 
        stream={myStream}
        isMuted={isMuted}
        isVideoOff={isVideoOff}
        onToggleMic={toggleMic}
        onToggleCam={toggleCam}
        onJoin={joinRoom}
      />
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4 overflow-hidden">
      
      <div className="absolute top-4 right-4 z-40">
        <button
          onClick={() => setIsChatOpen(true)}
          className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full text-white shadow-lg transition"
        >
          <MessageSquare size={24} />
        </button>
      </div>

      <h1 className="text-2xl mb-8 font-bold">
        Room: <span className="text-blue-500">{roomId}</span>
      </h1>

      <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 w-full max-w-7xl justify-items-center px-4 transition-all duration-300 ${isChatOpen ? "mr-80" : ""}`}>
        {myStream && (
          <VideoPlayer
            stream={myStream}
            isMe={true}
            username="You"
            isMuted={isMuted}
            isVideoOff={isVideoOff}
            onToggleMic={toggleMic}
            onToggleCam={toggleCam}
            onDisconnect={handleEndCall}
          />
        )}

        {Object.keys(peers).map((peerId) => (
          <VideoPlayer
            key={peerId}
            stream={peers[peerId]}
            isMe={false}
            username={peerId}
          />
        ))}
      </div>

      <Chat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        messages={messages}
        onSendMessage={sendMessage}
      />
    </div>
  );
}

export default Room;