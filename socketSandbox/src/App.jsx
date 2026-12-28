import GameBox from "./components/GameBox";
import Chat from "./components/Chat";
import { useEffect, useState } from "react";
import socket from "./services/socket";

const App = () => {
  const [messages, setMessages] = useState([]);

  const addMessage = (name, msg, type, sendBack = true) => {
    const obj = {
      name: name,
      msg: msg,
      type: type,
    };
    setMessages((prev) => [...prev, obj]);
    if (sendBack) {
      socket.emit("send:msg", obj);
    }
  };

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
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

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("receive:msg");
      socket.disconnect();
    };
  }, []);

  return (
    <div className="w-screen h-screen p-8 grid grid-cols-3 grid-rows-1 gap-5 overflow-hidden">
      <div className="col-span-2 flex justify-center items-center">
        <GameBox />
      </div>
      <div className="col-span-1 min-h-0 min-w-0">
        <Chat messages={messages} addMessage={addMessage} />
      </div>
    </div>
  );
};

export default App;
