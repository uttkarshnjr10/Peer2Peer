const roomHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-room", (roomId, userId) => {
      socket.join(roomId);
      socket.to(roomId).emit("user-connected", userId);
    });

    socket.on("offer", (data) => {
      socket.to(data.target).emit("offer", {
        offer: data.offer,
        callerId: socket.id,
      });
    });

    socket.on("answer", (data) => {
      socket.to(data.target).emit("answer", {
        answer: data.answer,
        callerId: socket.id,
      });
    });

    socket.on("ice-candidate", (data) => {
      socket.to(data.target).emit("ice-candidate", {
        candidate: data.candidate,
        callerId: socket.id,
      });
    });

    socket.on("disconnecting", () => {
      const rooms = [...socket.rooms];
      rooms.forEach((roomId) => {
        socket.to(roomId).emit("user-disconnected", socket.id);
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });

    socket.on("send-message", (data) => {
        io.to(data.roomId).emit("create-message", data);
    });
  });
};

module.exports = roomHandler;