import { useEffect, useRef } from "react";
import bg from "../assets/socketSandBox.png";
import characterSprite from "../assets/characterSprite.png";
import Sprite from "../services/Player";

const GameBox = () => {
  const keyRef = useRef(new Set());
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
        const keys = keyRef.current;
        const speed = 200;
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

        if (dx !== 0 || dy !== 0) {
          const len = Math.sqrt(dx * dx + dy * dy);
          dx /= len;
          dy /= len;

          playerRef.current.x += dx * speed * (delta / 1000);
          playerRef.current.y += dy * speed * (delta / 1000);

          playerRef.current.moving = true;
          player.moving = true;
        } else {
          playerRef.current.moving = false;
          player.moving = false;
        }

        const posX = playerRef.current.x;
        const posY = playerRef.current.y;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        player.updateFrame(delta);
        player.draw(ctx, posX, posY);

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
