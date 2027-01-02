import GameBox from "./components/GameBox";
import Chat from "./components/Chat";
import { useEffect, useState, useRef } from "react";
import createConnection from "./services/socket";
import characterSprite from "./assets/characterSprite.png";
import Sprite from "./services/Player.js";

const App = () => {
  const [connected, setConnected] = useState(false);
  const [connectionInput, setConnectionInput] = useState("");
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const keyRef = useRef(new Set());
  const playerRef = useRef({
    x: 20,
    y: 20,
    direction: "down",
    moving: false,
  });
  const playersRef = useRef(new Map());
  const spritesRef = useRef(new Map());
  const socketRef = useRef(null);

  const addMessage = (name, msg, type, sendBack = true) => {
    const obj = {
      name: name,
      msg: msg,
      type: type,
    };
    setMessages((prev) => [...prev, obj]);
    if (sendBack) {
      if (socket) {
        socket.emit("send:msg", obj);
      }
    }
  };

  useEffect(() => {
    if (!socket) {
      return;
    }
    socket.connect();

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("send:cords", {
        ...playerRef.current,
        id: socket.id,
      });
      console.log("Connected: ", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    socket.on("receive:msg", (msg) => {
      addMessage(msg.name, msg.msg, msg.type, false);
    });

    socket.on("receive:msgHistory", (history) => {
      setMessages(history);
    });

    socket.on("receive:cords", (players) => {
      playersRef.current = new Map(players.map((p) => [p.id, p]));
    });

    socket.io.on("reconnect_failed", () => {
      setConnectionInput("");
      setConnected(false);
      setSocket(null);
      addMessage("Server", "Couldn't Connect to Server", 2, false);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("receive:msg");
      socket.off("receive:cords");
      socket.off("reconnect_failed");
      socket.disconnect();
    };
  }, [socket]);

  const canvasRef = useRef(null);
  useEffect(() => {
    let player;
    let animationId;
    let prevTime = 0;
    let lastSent = 0;
    let wasMoving = false;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;

      canvas.width = Math.floor(width);
      canvas.height = Math.floor(height);

      ctx.imageSmoothingEnabled = false;
    });

    resizeObserver.observe(canvas.parentElement);

    const img = new Image();
    img.src = characterSprite;
    img.onload = () => {
      player = new Sprite(img);

      const gameLoop = (timestamp) => {
        const keys = keyRef.current;
        const speed = 250;
        const delta = timestamp - prevTime;
        prevTime = timestamp;

        let dx = 0;
        let dy = 0;

        if (keys.has("a")) {
          dx -= 1;
          playerRef.current.direction = "left";
          player.direction = "left";
        }
        if (keys.has("d")) {
          dx += 1;
          playerRef.current.direction = "right";
          player.direction = "right";
        }
        if (keys.has("w")) {
          dy -= 1;
          playerRef.current.direction = "up";
          player.direction = "up";
        }
        if (keys.has("s")) {
          dy += 1;
          playerRef.current.direction = "down";
          player.direction = "down";
        }

        const isMoving = dx !== 0 || dy !== 0;
        playerRef.current.moving = isMoving;
        player.moving = isMoving;

        if (isMoving != wasMoving || timestamp - lastSent >= 10) {
          const activeSocket = socketRef.current;

          if (activeSocket?.connected) {
            activeSocket.emit("send:cords", {
              ...playerRef.current,
              id: activeSocket.id,
            });
          }

          lastSent = timestamp;
          wasMoving = isMoving;
        }

        if (isMoving) {
          const len = Math.sqrt(dx * dx + dy * dy);
          dx /= len;
          dy /= len;

          playerRef.current.x += dx * speed * (delta / 1000);
          playerRef.current.y += dy * speed * (delta / 1000);
        }

        const posX = playerRef.current.x;
        const posY = playerRef.current.y;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        player.updateFrame(delta);
        player.draw(ctx, posX, posY);

        for (const [id, remotePlayer] of playersRef.current) {
          if (id == socketRef.current?.id) continue;
          let sprite = spritesRef.current.get(id);

          if (!sprite) {
            sprite = new Sprite(img);
            spritesRef.current.set(id, sprite);
          }

          sprite.direction = remotePlayer.direction;
          sprite.moving = remotePlayer.moving;

          sprite.updateFrame(delta);
          sprite.draw(ctx, remotePlayer.x, remotePlayer.y);
        }

        animationId = requestAnimationFrame(gameLoop);
      };
      animationId = requestAnimationFrame(gameLoop);
    };

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      if (
        target.tagName == "INPUT" ||
        target.tagName == "TEXTAREA" ||
        target.tagName == "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }
      keyRef.current.add(e.key.toLowerCase());
    };

    const handleKeyUp = (e) => {
      keyRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useEffect(() => {
    socketRef.current = socket;
  }, [socket]);

  return (
    <div className="relative w-screen h-screen p-8 grid grid-cols-3 grid-rows-1 gap-5 overflow-hidden">
      <div className="col-span-2 flex justify-center items-center">
        <GameBox canvasRef={canvasRef} />
      </div>
      <div className="col-span-1 min-h-0 min-w-0">
        <Chat messages={messages} addMessage={addMessage} />
      </div>
      <div
        className={`${connected ? "hidden" : "flex"} absolute bg-[rgba(0,0,0,0.6)] w-full h-full justify-center items-center`}
      >
        <div className="bg-bg w-100 py-10 rounded-2xl shadow-shadow flex flex-col gap-3 justify-center items-center">
          <p className="text-2xl">Add Server Link</p>
          <input
            type="text"
            value={connectionInput}
            placeholder="Server Link..."
            className="border-2 border-border rounded-md px-2 py-1 mt-2"
            onChange={(e) => {
              setConnectionInput(e.target.value);
            }}
          />
          <button
            className="border-2 border-border rounded-lg px-5 py-1 cursor-pointer text-text hover:text-text-h duration-75"
            onClick={() => {
              if (connectionInput.trim() != "") {
                setSocket(createConnection(connectionInput.trim()));
                addMessage("Server", "Connecting to Server", 2, false);
              }
            }}
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
