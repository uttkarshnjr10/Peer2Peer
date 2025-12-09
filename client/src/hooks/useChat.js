import { useEffect, useState } from "react";
import toast from "react-hot-toast"; // Import
import { socket } from "../socket";

export const useChat = (roomId) => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const handleNewMessage = (data) => {
      setMessages((prev) => [...prev, data]);
 
      if (data.userId !== socket.id) {
        toast(`${data.userId.slice(0, 4)}: ${data.message}`, {
            icon: '💬',
        });
      }
    };

    socket.on("create-message", handleNewMessage);

    return () => {
      socket.off("create-message", handleNewMessage);
    };
  }, []);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    
    socket.emit("send-message", {
      roomId,
      message: text,
      userId: socket.id,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  return { messages, sendMessage };
};