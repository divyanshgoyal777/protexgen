// Linear Congruential Generator

const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 400;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "PRNG (Pseudo Random Number Generator)");
r.SetTargetFPS(60);

let state = 1;

const generateRandom = () => {
  state = (3 * state + 2) % 10;
  return state;
};

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let x = 0; x < WIDTH; x += 10) {
    const value = generateRandom();

    const brightness = Math.floor((value / 9) * 255);

    const color = {
      r: brightness,
      g: brightness,
      b: brightness,
      a: 255,
    };

    r.DrawRectangle(x, 150, 10, 100, color);
  }

  r.EndDrawing();
}

r.CloseWindow();
