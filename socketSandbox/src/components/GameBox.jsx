import bg from "../assets/socketSandBox.png";

const GameBox = ({ canvasRef }) => {
  return (
    <div
      className="w-full h-full rounded-xl bg-cover bg-center border-border border-4"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "110%",
        backgroundPosition: "50% 50%",
        imageRendering: "pixelated",
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full"></canvas>
    </div>
  );
};

export default GameBox;
