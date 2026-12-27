const r = require("raylib");

const WIDTH = 1200;
const HEIGHT = 1000;

const TOTAL_WALKS = 400;
const FONT_SIZE = 20;

const centerX = WIDTH / 2;
const centerY = HEIGHT / 2;

const STATE = {
  IDLE: "idle",
  ANIMATING: "animating",
  COMPLETED: "completed",
};

let currentState = STATE.IDLE;
let currentWalk = 0;

const paths = [];

const colors = [
  r.RED,
  r.SKYBLUE,
  r.PURPLE,
  r.YELLOW,
  r.LIME,
  r.ORANGE,
  r.RAYWHITE,
  r.PINK,
  r.GREEN,
  r.GOLD,
  r.MAGENTA,
  r.VIOLET,
  r.BLUE,
];

const random = (min, max) => r.GetRandomValue(min, max);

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

const generateAllWalks = () => {
  for (let i = 0; i < TOTAL_WALKS; i++) {
    generateWalk();
  }

  currentState = STATE.COMPLETED;
};

const updateAnimation = () => {
  if (currentWalk < TOTAL_WALKS) {
    generateWalk();
    currentWalk++;
  }

  if (currentWalk >= TOTAL_WALKS) {
    currentState = STATE.COMPLETED;
  }
};

const resetDrawing = () => {
  paths.length = 0;
  currentWalk = 0;
  currentState = STATE.IDLE;
};

const startAnimation = () => {
  resetDrawing();
  currentState = STATE.ANIMATING;
};

const handleInput = () => {
  if (r.IsKeyPressed(r.KEY_A)) {
    startAnimation();
  }

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    resetDrawing();
    generateAllWalks();
  }

  if (r.IsKeyPressed(r.KEY_R)) {
    resetDrawing();
  }
};

const drawInstructions = () => {
  const instructions = [
    "Press A to animate random walks",
    "Press SPACE to generate instantly",
    "Press R to reset",
  ];

  const spacing = 15;

  const totalHeight =
    instructions.length * FONT_SIZE + (instructions.length - 1) * spacing;

  const startY = (HEIGHT - totalHeight) / 2;

  instructions.forEach((instruction, index) => {
    const textWidth = r.MeasureText(instruction, FONT_SIZE);

    r.DrawText(
      instruction,
      (WIDTH - textWidth) / 2,
      startY + index * (FONT_SIZE + spacing),
      FONT_SIZE,
      index === 0 ? r.WHITE : r.GRAY,
    );
  });
};

const drawPaths = () => {
  for (const path of paths) {
    r.DrawLine(path.x1, path.y1, path.x2, path.y2, path.color);
  }
};

const render = () => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  if (currentState === STATE.IDLE) {
    drawInstructions();
  }

  drawPaths();

  r.EndDrawing();
};

const update = () => {
  handleInput();

  if (currentState === STATE.ANIMATING) {
    updateAnimation();
  }
};

const main = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "Colorful Random Walks");
  r.SetTargetFPS(60);

  while (!r.WindowShouldClose()) {
    update();
    render();
  }

  r.CloseWindow();
};

main();
