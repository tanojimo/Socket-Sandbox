import GameBox from "./components/GameBox";

const App = () => {
  return (
    <div className="w-screen h-screen grid grid-cols-3">
      <div className="col-span-2 p-8 flex justify-center items-center">
        <GameBox />
      </div>
      <div className="col-span-1"></div>
    </div>
  );
};

export default App;
