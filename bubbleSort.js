const numbers = [9, 8, 7, 6, 5];
const steps = [];

console.log("Initial:", numbers);

for (let i = 0; i < numbers.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < numbers.length - i - 1; j++) {
        steps.push({ array: [...numbers], index1: j, index2: j + 1, value1: numbers[j], value2: numbers[j + 1], action: "compare" });
        if (numbers[j] > numbers[j + 1]) {
            steps.push({ array: [...numbers], index1: j, index2: j + 1, value1: numbers[j], value2: numbers[j + 1], action: "swap" });
            [numbers[j], numbers[j + 1]] = [numbers[j + 1], numbers[j]];
            swapped = true;
        }
    }

    if (!swapped) {
        break;
    }
}

console.log("Sorted:", numbers);
console.log("Steps:", steps);