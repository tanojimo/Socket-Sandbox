import GameBox from "./components/GameBox";
import Chat from "./components/Chat";
import { useEffect, useState } from "react";
import socket from "./services/socket";

const App = () => {
  const [messages, setMessages] = useState([]);

  const addMessage = (name, msg, type) => {
    setMessages((prev) => [
      ...prev,
      {
        name: name,
        msg: msg,
        type: type,
      },
    ]);
    socket.emit("send:msg", {
      id: socket.id,
      name: name,
      msg: msg,
      type: type,
    });
  };

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected: ", socket.id);
      addMessage("Server", `Successfully Connected with id: ${socket.id}`, 2);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.disconnect();
    };
  }, []);

  return (
    <div className="w-screen h-screen p-8 grid grid-cols-3 gap-5">
      <div className="col-span-2 flex justify-center items-center">
        <GameBox />
      </div>
      <div className="col-span-1">
        <Chat messages={messages} addMessage={addMessage} />
      </div>
    </div>
  );
};

export default App;
