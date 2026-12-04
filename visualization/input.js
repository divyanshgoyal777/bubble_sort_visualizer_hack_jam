const r = require("raylib");
const { getBubbleSortData } = require("./bubbleSort");

const getValidateInput = (input) => {
    const splitOnCommas = input.split(",");
    const getNumbers = splitOnCommas.filter((s) => s.trim() !== "");
    const convertToNum = getNumbers.map((s) => Number(s));

    return convertToNum;
};

const getInput = (world) => {
    const { data } = world;
    const key = r.GetKeyPressed();

    switch (true) {
        case (key >= r.KEY_ZERO && key <= r.KEY_NINE):
            digit = String(Math.abs(key - r.KEY_ZERO));
            data.input += digit;
            break;

        case (key === r.KEY_COMMA):
            data.input += String.fromCharCode(r.KEY_COMMA);
            break;

        case (key === r.KEY_BACKSPACE):
            data.input = data.input.slice(0, -1);
            break;

        case (key === r.KEY_ENTER):
            console.log("enter");
            data.validateInput = getValidateInput(data.input);
            data.bubbleSort = getBubbleSortData(data.validateInput);
            break;
    }
};

module.exports = {
    getValidateInput, getInput,
};