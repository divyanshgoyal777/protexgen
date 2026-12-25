const r = require("raylib");

const WIDTH = 900;
const HEIGHT = 700;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "Colorful Random Walks");
r.SetTargetFPS(60);

const centerX = WIDTH / 2;
const centerY = HEIGHT / 2;

const paths = [];

const random = (min, max) => r.GetRandomValue(min, max);

const colors = [
  { r: 255, g: 50, b: 100, a: 255 },
  { r: 50, g: 220, b: 255, a: 255 },
  { r: 180, g: 80, b: 255, a: 255 },
  { r: 255, g: 220, b: 50, a: 255 },
  { r: 70, g: 255, b: 130, a: 255 },
  { r: 255, g: 140, b: 50, a: 255 },
  { r: 230, g: 230, b: 255, a: 255 },
];

const generateWalk = () => {
  let x = centerX;
  let y = centerY;

  let angle = (random(0, 359) * Math.PI) / 180;

  const color = colors[random(0, colors.length - 1)];

  const steps = random(400, 900);

  for (let i = 0; i < steps; i++) {
    const oldX = x;
    const oldY = y;

    angle += (random(-35, 35) * Math.PI) / 180;

    const stepLength = random(1, 3);

    x += Math.cos(angle) * stepLength;
    y += Math.sin(angle) * stepLength;

    paths.push({
      x1: oldX,
      y1: oldY,
      x2: x,
      y2: y,
      color,
    });
  }
};

for (let i = 0; i < 200; i++) {
  generateWalk();
}

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const path of paths) {
    r.DrawLine(path.x1, path.y1, path.x2, path.y2, path.color);
  }

  r.EndDrawing();
}

r.CloseWindow();
