const io = require("socket.io")(3000, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

let messages = [];
let playerCords = [];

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
  socket.emit("receive:cords", playerCords);
  socket.emit("receive:msgHistory", messages);
  sendMsgToClient("Server", `Successfully Connected with id: ${socket.id}`, 2);
  socket.on("send:msg", (msg) => {
    messages.push(msg);
    msg.type = 1;
    socket.broadcast.emit("receive:msg", msg);
  });

  socket.on("send:cords", (cords) => {
    const player = playerCords.find((p) => p.id == cords.id);
    if (player) {
      player.x = cords.x;
      player.y = cords.y;
      player.direction = cords.direction;
      player.moving = cords.moving;
    } else {
      playerCords.push(cords);
    }
    io.emit("receive:cords", playerCords);
  });

  socket.on("disconnect", () => {
    const i = playerCords.findIndex((p) => p.id == socket.id);
    if (i != -1) {
      playerCords.splice(i, 1);
    }
    socket.broadcast.emit("receive:cords", playerCords);
    sendMsgToClient("Server", "User Disconnected", 2);
  });
});
