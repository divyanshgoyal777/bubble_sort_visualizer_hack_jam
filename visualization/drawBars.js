const r = require("raylib");

const getMaxHeight = (basline) => {
    return (90 * basline) / 100;
};

const getMax = (data, basline) => {
    const maxValue = Math.max(...data);
    const maxHeight = getMaxHeight(basline);

    return { maxValue, maxHeight };
};

const drawBar = (x, y, width, height, color) => {
    r.DrawRectangle(x, y, width, height, color);
};

const drawBars = (numbers, unit, barWidth, basline, color) => {
    numbers.forEach((n, index) => {
        console.log(n, index);
        const x = barWidth * index;
        const height = unit * n;
        const y = basline - height;

        drawBar(x, y, barWidth, height, color);
    });
};

const drawGraph = (world) => {
    const { validateInput: numbers } = world.data;
    const { baseline, width: screenWidth } = world.screen;

    const barWidth = screenWidth / numbers.length;
    const { maxValue, maxHeight } = getMax(numbers, baseline);
    const unit = maxHeight / maxValue;

    drawBars(numbers, unit, barWidth, baseline, r.BLUE);
};

module.exports = {
    drawGraph,
};
