const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 600;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "Distance Texture");
r.SetTargetFPS(60);

const centerX = WIDTH / 2;
const centerY = HEIGHT / 2;

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const distance = Math.hypot(x - centerX, y - centerY);
      let brightness = 255 - distance * 0.8;

      brightness = Math.max(0, Math.min(255, brightness));

      r.DrawPixel(x, y, {
        r: brightness,
        g: brightness,
        b: brightness,
        a: 255,
      });
    }
  }

  r.EndDrawing();
}

r.CloseWindow();
