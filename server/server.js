const io = require("socket.io")(3000, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

let messages = [];

const sendMsgToClient = (name, msg, type) => {
  const obj = {
    name: name,
    msg: msg,
    type: type,
  };
  io.emit("receive:msg", obj);
  messages.push(obj);
};

io.on("connection", (socket) => {
  socket.emit("receive:msgHistory", messages);
  sendMsgToClient("Server", `Successfully Connected with id: ${socket.id}`, 2);
  socket.on("send:msg", (msg) => {
    messages.push(msg);
    msg.type = 1;
    socket.broadcast.emit("receive:msg", msg);
  });

  socket.on("disconnect", () => {
    sendMsgToClient("Server", "User Disconnected", 2);
  });
});
