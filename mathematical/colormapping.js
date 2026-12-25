const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 600;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "Color Mapping");
r.SetTargetFPS(60);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const value = (x / WIDTH) * 255;
      let color;

      // 1. DISCRETE COLOR MAPPING
      if (value < 50) {
        color = r.DARKBLUE;
      } else if (value < 90) {
        color = r.SKYBLUE;
      } else if (value < 130) {
        color = r.GREEN;
      } else if (value < 180) {
        color = r.BROWN;
      } else if (value < 220) {
        color = r.GRAY;
      } else {
        color = r.WHITE;
      }

      // 2. CONTINUOUS COLOR MAPPING
      // const t = value / 255;
      // color = {
      //   r: 255 * t,
      //   g: 255 * (1 - t),
      //   b: 150,
      //   a: 255,
      // };

      r.DrawPixel(x, y, color);
    }
  }

  r.EndDrawing();
}

r.CloseWindow();
