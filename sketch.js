const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
};

const setup = () => {
    // prepare the sketch
};

const update = () => {
    // change the state
};

const draw = () => {
    // draw the current state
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