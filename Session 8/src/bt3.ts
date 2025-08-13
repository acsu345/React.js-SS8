function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse(); 
}
let numbers = [1, 2, 3, 4];
let reversedNumbers = reverseArray<number>(numbers);
console.log(reversedNumbers); 

let strings = ["a", "b", "c"];
let reversedStrings = reverseArray<string>(strings);
console.log(reversedStrings);