const io = require("socket.io")(3000, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

let messages = [];

io.on("connection", (socket) => {
  console.log(socket.id);
  socket.on("send:msg", (msg) => {
    messages.push(msg);
    console.log(messages);
  });
});
