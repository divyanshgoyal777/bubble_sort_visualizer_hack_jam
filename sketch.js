const r = require("raylib");
const { getInput, handleMouseClick, handleMouseHover } = require("./visualization/input");
const { drawInputs, drawButtons, drawLabels, drawAction } = require("./visualization/drawUI");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = { width: 1400, height: 800, fps: 60, title: "Bubble Sort Visualizer" };
    screen.baseline = screen.height - 200;
    const gap = 10;
    const data = { input: "", validateInput: "" };
    const buttons = {
        prev: { x: 1050, y: 730, width: 100, height: 50, color: r.BLUE },
        next: { x: 1200, y: 730, width: 100, height: 50, color: r.BLUE },
    };
    const step = { currentStep: 0, bubbleSortLength: 0 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(60);
    r.InitAudioDevice();

    const sounds = {};
    sounds.buttonClickSound = r.LoadSound("./sound/button.wav");
    sounds.swapSound = r.LoadSound("./sound/swap.wav");
    sounds.completeSound = r.LoadSound("./sound/complete.wav");

    return { screen, data, gap, buttons, step, sounds };
};

const update = (world) => {
    getInput(world);
    handleMouseClick(world.buttons, world.step, world.sounds);
    handleMouseHover(world.buttons, world.step);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    const { prev, next } = world.buttons;
    const { step, data } = world;

    drawInputs(data);
    drawButtons(prev, next);
    drawLabels();
    drawAction(step, data, world);

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };