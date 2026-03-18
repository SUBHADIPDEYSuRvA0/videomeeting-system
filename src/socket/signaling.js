exports.setupSignaling = (io) => {
  io.on('connection', (socket) => {
    console.log('User Connected:', socket.id);

    socket.on('join-room', (roomId, userId) => {
      socket.join(roomId);
      // Notify others in the room
      socket.to(roomId).emit('user-connected', userId);

      socket.on('disconnect', () => {
        socket.to(roomId).emit('user-disconnected', userId);
      });
    });

    // Custom events like chat or hand-raising
    socket.on('send-message', (roomId, message) => {
      io.to(roomId).emit('receive-message', message);
    });
  });
};