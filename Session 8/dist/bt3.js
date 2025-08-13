"use strict";
function reverseArray(arr) {
    return arr.slice().reverse();
}
let numbers = [1, 2, 3, 4];
let reversedNumbers = reverseArray(numbers);
console.log(reversedNumbers);
let strings = ["a", "b", "c"];
let reversedStrings = reverseArray(strings);
console.log(reversedStrings);
