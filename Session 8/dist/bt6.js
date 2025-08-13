"use strict";
function findElement(arr, value) {
    for (let item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
const number1 = [1, 3, 5, 7, 9];
console.log(findElement(number1, 5));
console.log(findElement(number1, 8));
const string = ["apple", "banana", "cherry"];
console.log(findElement(string, "banana"));
console.log(findElement(string, "grape"));
