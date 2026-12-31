const io = require("socket.io")(3000, {
  cors: {
    origin: [
      "https://tanojimo.github.com/socketSandbox",
      "http://localhost:5173",
    ],
  },
});

let messages = [];
const playerCords = new Map();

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
  socket.emit("receive:cords", Array.from(playerCords.values()));
  socket.emit("receive:msgHistory", messages);
  sendMsgToClient("Server", `Successfully Connected with id: ${socket.id}`, 2);
  socket.on("send:msg", (msg) => {
    messages.push(msg);
    msg.type = 1;
    socket.broadcast.emit("receive:msg", msg);
  });

  socket.on("send:cords", (cords) => {
    playerCords.set(socket.id, {
      id: socket.id,
      x: cords.x,
      y: cords.y,
      direction: cords.direction,
      moving: cords.moving,
    });
    socket.broadcast.emit("receive:cords", Array.from(playerCords.values()));
  });

  socket.on("disconnect", () => {
    playerCords.delete(socket.id);
    socket.broadcast.emit("receive:cords", Array.from(playerCords.values()));
    sendMsgToClient("Server", "User Disconnected", 2);
  });
});
