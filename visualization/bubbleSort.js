const { YELLOW, ORANGE } = require("raylib");

const getBubbleSortedData = (arr) => {
    const numbers = [...arr];
    const steps = [];

    for (let i = 0; i < numbers.length - 1; i++) {
        let swapped = false;
        for (let j = 0; j < numbers.length - i - 1; j++) {
            steps.push({
                array: [...numbers],
                index1: j,
                index2: j + 1,
                value1: numbers[j],
                value2: numbers[j + 1],
                action: "compare",
                color: ORANGE
            });
            if (numbers[j] > numbers[j + 1]) {
                [numbers[j], numbers[j + 1]] = [numbers[j + 1], numbers[j]];
                steps.push({
                    array: [...numbers],
                    index1: j,
                    index2: j + 1,
                    value1: numbers[j],
                    value2: numbers[j + 1],
                    action: "swap",
                    color: YELLOW
                });
                swapped = true;
            }
        }

        if (!swapped) break;
    }

    return steps;
};

module.exports = { getBubbleSortedData };