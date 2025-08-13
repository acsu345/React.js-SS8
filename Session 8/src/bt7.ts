function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for (let subArr of arr) {
        result.push(...subArr); 
    }
    return result;
}
console.log(flatten<number>([[1, 2], [3, 4], [5, 6]]));

console.log(flatten<string>([['apple', 'banana'], ['cherry'], ['date', 'elderberry']]));
