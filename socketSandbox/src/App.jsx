import GameBox from "./components/GameBox";
import Chat from "./components/Chat";
import { useEffect } from "react";
import socket from "./services/socket";

const App = () => {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected: ", socket.id);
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
        <Chat />
      </div>
    </div>
  );
};

export default App;
