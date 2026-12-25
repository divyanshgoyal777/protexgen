const r = require("raylib");

const WIDTH = 1000;
const HEIGHT = 1000;

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(WIDTH, HEIGHT, "RGB");
r.SetTargetFPS(60);

const getColor = () => {
  return {
    r: r.GetRandomValue(0, 255),
    g: r.GetRandomValue(0, 255),
    b: r.GetRandomValue(0, 255),
    a: 255,
  };
};

const getPixels = () =>
  Array.from({ length: WIDTH * HEIGHT }, (_, i) => ({
    x: i % WIDTH,
    y: Math.floor(i / WIDTH),
    color: getColor(),
  }));

const pixels = getPixels();

const drawPixels = (pixels) => {
  for (const pixel of pixels) {
    r.DrawPixel(pixel.x, pixel.y, pixel.color);
  }
};

const main = () => {
  while (!r.WindowShouldClose()) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawPixels(pixels);

    r.EndDrawing();
  }

  r.CloseWindow();
};

main();
