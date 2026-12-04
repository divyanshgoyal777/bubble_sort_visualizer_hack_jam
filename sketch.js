const r = require("raylib");
const { getInput } = require("./visualization/input");
const { drawGraph } = require("./visualization/drawBars");

const running = () => {
    return !r.WindowShouldClose();
};

const setup = () => {
    const screen = { width: 600, height: 400, fps: 60 };
    screen.baseline = screen.height - 100;
    const data = { input: "", validateInput: [], bubbleSort: [] };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, "Bubble Sort Visualizer");
    r.SetTargetFPS(60);

    return { screen, data };
};

const update = (world) => {
    getInput(world);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawText(world.data.input, 100, 100, 30, r.BLACK);
    r.DrawText(`[${world.data.validateInput}]`, 100, 200, 30, r.BLACK);
    drawGraph(world);
    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
