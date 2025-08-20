const { createServer } = require('http');
const { Server } = require('socket.io');

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "http://192.168.29.97:5500", 
    methods: ["GET", "POST"]
  }
});

const users = {};

io.on('connection', socket => {
//   console.log("New connection:", socket.id);

  socket.on('new-user-joined', name => {
    users[socket.id] = name;
    // console.log(`${name} joined with ID ${socket.id}`);
    socket.broadcast.emit('user-joined', name);  
    socket.emit('name-registered', name);
  });

  socket.on('send', message => {
    const senderName = users[socket.id] || "Anonymous";
    // console.log(`Message from ${senderName}: ${message}`);
    socket.broadcast.emit('receive', { message, name: senderName });
  });

  socket.on('disconnect', () => {
    if (users[socket.id]) {
      socket.broadcast.emit('user-left', users[socket.id]);
    //   console.log(`${users[socket.id]} disconnected`);
      delete users[socket.id];
    }
  });
});

httpServer.listen(8000, () => {
  console.log("Server is running on port 8000");
});
