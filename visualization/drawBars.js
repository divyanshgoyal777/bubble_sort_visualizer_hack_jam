const r = require("raylib");

const getMaxHeight = (baseline) => baseline * 0.9;

const getMax = (data, baseline) => {
    const maxValue = Math.max(...data);
    const maxHeight = getMaxHeight(baseline);

    return { maxValue, maxHeight };
};

const drawBar = (x, y, width, height, color) => r.DrawRectangle(x, y, width, height, color);

const drawNumber = (num, x, y, size, color) => r.DrawText(num, x, y, size, color);

const getColor = (i, currentStep, length, { index1, index2, color }) => {
    if (currentStep === length - 1) {
        return r.GREEN;
    } else if (i === index1 || i === index2 && currentStep !== length - 1) {
        return color;
    } else {
        return r.GRAY;
    }
};

const drawBars = (currentStep, bubbleSort, unit, gap, barWidth, baseline) => {
    const { array } = bubbleSort[currentStep];
    let x = gap / 2;

    array.forEach((n, i) => {
        const height = unit * n;
        const y = baseline - height;
        const color = getColor(i, currentStep, bubbleSort.length, bubbleSort[currentStep]);
        const numberX = x + barWidth / 2;
        const numberY = y + height + 10;

        drawBar(x, y, barWidth, height, color);
        drawNumber(String(n), numberX, numberY, 20, r.BLACK);

        x = x + barWidth + gap;
    });
};

const drawGraph = (world) => {
    const { screen: { baseline, width }, gap, data: { bubbleSort }, step: { currentStep } } = world;
    const numbers = bubbleSort[currentStep].array;
    const newWidth = width - gap * numbers.length - 1;
    const barWidth = newWidth / numbers.length;
    const { maxValue, maxHeight } = getMax(numbers, baseline);
    const unit = maxHeight / maxValue;

    drawBars(currentStep, bubbleSort, unit, gap, barWidth, baseline);
};

module.exports = { drawGraph };