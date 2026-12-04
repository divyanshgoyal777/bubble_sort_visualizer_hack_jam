const r = require("raylib");
const { getBubbleSortedData } = require("./bubbleSort");

const getValidateInput = (input) => input.split(",").filter((s) => s.trim() !== "").map((s) => Number(s));

const getInput = (world) => {
    const { data, step } = world;
    const key = r.GetKeyPressed();

    switch (true) {
        case (key >= r.KEY_ZERO && key <= r.KEY_NINE):
            data.input += String(Math.abs(key - r.KEY_ZERO));
            break;

        case (key === r.KEY_COMMA):
            data.input += String.fromCharCode(r.KEY_COMMA);
            break;

        case (key === r.KEY_BACKSPACE):
            data.input = data.input.slice(0, -1);
            break;

        case (key === r.KEY_ENTER):
            data.validateInput = getValidateInput(data.input);
            data.bubbleSort = getBubbleSortedData(data.validateInput);
            step.bubbleSortLength = data.bubbleSort.length - 1;
            break;
    }
};

const isMouseInside = (button, mouse) => {
    return mouse.x >= button.x
        && mouse.x <= button.x + button.width
        && mouse.y >= button.y
        && mouse.y <= button.y + button.height;
};

const performPrev = (step) => {
    if (step.currentStep > 0) step.currentStep = step.currentStep - 1;
};

const performNext = (step) => {
    if (step.currentStep < step.bubbleSortLength) step.currentStep = step.currentStep + 1;
};

const handleMouseHover = (buttons) => {
    const mouse = r.GetMousePosition();

    if (isMouseInside(buttons.prev, mouse)) {
        r.SetMouseCursor(r.MOUSE_CURSOR_POINTING_HAND);
    }
    else if (isMouseInside(buttons.next, mouse)) {
        r.SetMouseCursor(r.MOUSE_CURSOR_POINTING_HAND);
    }
    else {
        r.SetMouseCursor(r.MOUSE_CURSOR_DEFAULT);
    }
};

const handleMouseClick = function (buttons, step, { buttonClickSound }) {
    const mouse = r.GetMousePosition();

    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;
    if (isMouseInside(buttons.prev, mouse)) {
        r.PlaySound(buttonClickSound);
        performPrev(step);
    }
    else if (isMouseInside(buttons.next, mouse)) {
        r.PlaySound(buttonClickSound);
        performNext(step);
    }
};

module.exports = { getValidateInput, getInput, handleMouseHover, handleMouseClick };