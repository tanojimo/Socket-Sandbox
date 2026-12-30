export default class Sprite {
  constructor(img, speed = 120) {
    this.image = img;
    this.speed = speed;
    this.elapsed = 0;

    this.scale = 3;

    this.frameWidth = 16;
    this.frameHeight = 16;

    this.frame = 0;
    this.maxFrames = 4;

    this.moving = false;
    this.direction = "down";

    this.directions = {
      down: 0,
      up: 1,
      left: 2,
      right: 3,
    };
  }

  updateFrame(delta) {
    if (!this.moving) {
      this.frame = 0;
      this.elapsed = 0;
      return;
    }

    this.elapsed += delta;

    if (this.elapsed >= this.speed) {
      this.frame = (this.frame + 1) % this.maxFrames;
      if (this.frame == 0) {
        this.frame = 1;
      }
      this.elapsed = 0;
    }
  }

  draw(ctx, x, y) {
    const row = this.directions[this.direction];
    ctx.drawImage(
      this.image,
      this.frameWidth * this.frame,
      this.frameHeight * row,
      this.frameWidth,
      this.frameHeight,
      x,
      y,
      this.frameWidth * this.scale,
      this.frameHeight * this.scale,
    );
  }
}
