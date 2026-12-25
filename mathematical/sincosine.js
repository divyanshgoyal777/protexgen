const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 600;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "Sine and Cosine");
r.SetTargetFPS(60);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      // 1. SINE
      // const value = Math.sin(x * 0.03);

      // 2. COSINE
      // const value = Math.cos(x * 0.03);

      // 3. MIX SINE AND COSINE
      const value = Math.sin(x * 0.03) + Math.cos(y * 0.03);

      // Convert value (-1 to 1) into brightness (0 to 255)
      const brightness = ((value + 1) / 2) * 255;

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
