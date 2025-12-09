import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  const handleJoin = () => {
    if (!roomId) return;
    navigate(`/room/${roomId}`);
  };


  const handleCreate = () => {
    const randomId = Math.random().toString(36).substring(2, 9);
    navigate(`/room/${randomId}`);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6 text-blue-500">Video Chat</h1>
        
        {/* Input for joining */}
        <input 
          type="text" 
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full p-3 mb-4 bg-gray-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        {/* Buttons Grid */}
        <div className="flex gap-4">
            <button 
            onClick={handleJoin}
            className="flex-1 bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-bold transition"
            >
            Join Room
            </button>
            
            <button 
            onClick={handleCreate}
            className="flex-1 bg-green-600 hover:bg-green-500 py-3 rounded-lg font-bold transition"
            >
            Create New
            </button>
        </div>
      </div>
    </div>
  );
}

export default Home;