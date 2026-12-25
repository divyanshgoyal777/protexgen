const r = require("raylib");

const WIDTH = 800;
const HEIGHT = 300;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "Grayscale Gradient");
r.SetTargetFPS(60);

const lerp = (a, b, t) => a + (b - a) * t;

const getRectangles = (n) => {
  const rectangles = [];
  const rectWidth = WIDTH / n;

  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const brightness = Math.round(lerp(0, 255, t));

    rectangles.push({
      x: Math.floor(i * rectWidth),
      width: Math.ceil((i + 1) * rectWidth) - Math.floor(i * rectWidth),
      color: {
        r: brightness,
        g: brightness,
        b: brightness,
        a: 255,
      },
    });
  }

  return rectangles;
};

const rectangles = getRectangles(WIDTH);

const drawRectangles = (rectangles) => {
  rectangles.forEach((rect) => {
    r.DrawRectangle(rect.x, 0, rect.width, HEIGHT, rect.color);
  });
};

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawRectangles(rectangles);

  r.EndDrawing();
}

r.CloseWindow();
