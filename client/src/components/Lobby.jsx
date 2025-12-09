import { VideoPlayer } from "./VideoPlayer";

const Lobby = ({ 
  stream, 
  onJoin, 
  isMuted, 
  isVideoOff, 
  onToggleMic, 
  onToggleCam 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-2">Get Ready</h1>
      <p className="text-gray-400 mb-8">Check your camera and microphone before joining</p>

      <div className="mb-8">
        {stream && (
          <VideoPlayer
            stream={stream}
            isMe={true}
            username="Preview"
            isMuted={isMuted}
            isVideoOff={isVideoOff}
            onToggleMic={onToggleMic}
            onToggleCam={onToggleCam}
            onDisconnect={null} 
          />
        )}
      </div>

      <button
        onClick={onJoin}
        className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-bold text-lg shadow-lg transition transform hover:scale-105"
      >
        Join Room
      </button>
    </div>
  );
};

export default Lobby;