import { useState } from "react";
import { Send, X } from "lucide-react";

const Chat = ({ isOpen, onClose, messages, onSendMessage }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendMessage(input);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-gray-800 border-l border-gray-700 flex flex-col shadow-2xl z-50">
      {/* Header */}
      <div className="p-4 bg-gray-900 border-b border-gray-700 flex justify-between items-center text-white">
        <h2 className="font-bold">Room Chat</h2>
        <button onClick={onClose} className="hover:text-red-400 transition">
          <X size={24} />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className="flex flex-col">
             <span className="text-xs text-gray-400 mb-1">
                {msg.userId ? `${msg.userId.slice(0, 4)}...` : "User"} at {msg.timestamp}
             </span>
             <div className="bg-gray-700 text-white p-2 rounded-lg break-words">
                {msg.message}
             </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-gray-900 border-t border-gray-700 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-gray-800 text-white p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          type="submit" 
          className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;