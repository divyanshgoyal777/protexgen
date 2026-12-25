const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 400;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(
  WIDTH,
  HEIGHT,
  "LCG (Linear Congruential Generator) Seed Comparison",
);
r.SetTargetFPS(60);

let seed = 456;
let state = seed;

const generateRandom = () => {
  state = (7 * state + 3) % 100;
  return state;
};

while (!r.WindowShouldClose()) {
  if (r.IsKeyPressed(r.KEY_ONE)) seed = 123;
  if (r.IsKeyPressed(r.KEY_TWO)) seed = 456;
  if (r.IsKeyPressed(r.KEY_THREE)) seed = 789;

  state = seed;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawText("Press 1, 2 or 3 to change seed", 20, 20, 20, r.WHITE);
  r.DrawText("Seed: " + seed, 20, 50, 20, r.GREEN);

  for (let x = 0; x < WIDTH; x += 10) {
    const value = generateRandom();

    const brightness = Math.floor((value / 99) * 255);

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
