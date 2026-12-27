import GameBox from "./components/GameBox";
import Chat from "./components/Chat";

const App = () => {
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
