const users = {};

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Register user
    socket.on("register", (userId) => {
      users[userId] = socket.id;
      console.log("Registered:", userId);
    });

    // Chat message (broadcast)
    socket.on("send_message", (data) => {
      io.emit("receive_message", data);
    });

    // User-specific notification
    socket.on("notify", ({ toUserId, message }) => {
      const targetSocket = users[toUserId];
      if (targetSocket) {
        io.to(targetSocket).emit("notification", message);
      }
    });

    // Cleanup on disconnect
    socket.on("disconnect", () => {
      for (let userId in users) {
        if (users[userId] === socket.id) {
          delete users[userId];
        }
      }
      console.log("User disconnected:", socket.id);
    });
  });
};
