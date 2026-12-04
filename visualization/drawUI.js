const r = require("raylib");
const { drawGraph } = require("./drawBars");

const drawInputs = (data) => {
    r.DrawText(`Enter Input: ${data.input}`, 100, 700, 30, r.BLACK);
    r.DrawText(`Your Input: [${data.validateInput}]`, 100, 750, 30, r.BLACK);
};

const drawButtons = (prev, next) => {
    r.DrawRectangle(prev.x, prev.y, prev.width, prev.height, prev.color);
    r.DrawText(`Prev`, 1060, 740, 30, r.WHITE);
    r.DrawRectangle(next.x, next.y, next.width, next.height, next.color);
    r.DrawText(`Next`, 1210, 740, 30, r.WHITE);
};

const drawLabels = () => {
    r.DrawRectangle(910, 680, 20, 20, r.ORANGE);
    r.DrawText("Comparing", 940, 680, 20, r.BLACK);
    r.DrawRectangle(1060, 680, 20, 20, r.YELLOW);
    r.DrawText("Swapping", 1090, 680, 20, r.BLACK);
    r.DrawRectangle(1190, 680, 20, 20, r.GREEN);
    r.DrawText("Sorted", 1220, 680, 20, r.BLACK);
};

const drawAction = (step, data, world) => {
    const { bubbleSortLength, currentStep } = step;
    if (bubbleSortLength > 0) {
        drawGraph(world);
        r.DrawText(`Action: ${data.bubbleSort[currentStep].action}`, 10, 10, 30, r.BLACK);
        if (currentStep < bubbleSortLength - 1 && data.bubbleSort[currentStep + 1].action === "swap") {
            r.PlaySound(world.sounds.swapSound);
        }
        if (currentStep === bubbleSortLength - 1) {
            r.PlaySound(world.sounds.completeSound);
        }
    }
};

module.exports = { drawInputs, drawButtons, drawLabels, drawAction };