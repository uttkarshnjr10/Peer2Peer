import { useEffect, useRef } from "react";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";
import IconButton from "./IconButton";

export const VideoPlayer = ({ 
  stream, 
  isMe, 
  username, 
  isMuted, 
  isVideoOff, 
  onToggleMic, 
  onToggleCam, 
  onDisconnect 
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="relative w-80 h-80 sm:w-96 sm:h-96 group">
      
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isMe} 
        className={`w-full h-full rounded-full object-cover border-4 shadow-2xl transition-all duration-300 ${
          isMe ? "border-blue-500 shadow-blue-500/20" : "border-green-500 shadow-green-500/20"
        } ${isVideoOff ? "bg-gray-800" : "bg-black"}`}
      />
      
      {/* Name Label */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 px-4 py-1.5 rounded-full text-white font-medium backdrop-blur-sm z-10">
        {username} {isMe && "(You)"}
      </div>

      {/* CONTROLS OVERLAY */}
      {isMe && (
        <div className="absolute inset-0 rounded-full bg-black/40 backdrop-blur-[2px] flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
          
          {/* Mic Toggle */}
          <IconButton onClick={onToggleMic} isActive={isMuted}>
            {isMuted ? <MicOff size={28} /> : <Mic size={28} />}
          </IconButton>

          {/* Camera Toggle */}
          <IconButton onClick={onToggleCam} isActive={isVideoOff}>
            {isVideoOff ? <VideoOff size={28} /> : <Video size={28} />}
          </IconButton>

          {/* End Call (Always Destructive/Red) */}
          <IconButton onClick={onDisconnect} isDestructive={true}>
            <PhoneOff size={28} />
          </IconButton>

        </div>
      )}
    </div>
  );
};