import { useEffect, useRef } from "react";
import bg from "../assets/socketSandBox.png";
import characterSprite from "../assets/characterSprite.png";

const GameBox = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = characterSprite;
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 16, 16, 0, 0, 16, 16);
    };

    return () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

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
