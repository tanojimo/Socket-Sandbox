import { useEffect, useRef } from "react";
import bg from "../assets/socketSandBox.png";
import characterSprite from "../assets/characterSprite.png";
import Sprite from "../services/Player";

const GameBox = () => {
  const playerRef = useRef({
    x: 20,
    y: 20,
    direction: "down",
    moving: true,
  });
  const canvasRef = useRef(null);
  useEffect(() => {
    let player;
    let animationId;
    let prevTime = 0;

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
        const delta = timestamp - prevTime;
        prevTime = timestamp;

        playerRef.current.direction = "down";
        player.moving = playerRef.current.moving;
        player.direction = playerRef.current.direction;
        // playerRef.current.x += 1;
        // playerRef.current.y += 1;
        // const posX = playerRef.current.x;
        const posY = playerRef.current.y;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        player.updateFrame(delta);
        player.draw(ctx, 0, posY);

        animationId = requestAnimationFrame(gameLoop);
      };
      animationId = requestAnimationFrame(gameLoop);
    };

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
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
