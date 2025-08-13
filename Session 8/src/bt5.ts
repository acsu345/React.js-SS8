function findFirstEven<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
    for (let item of arr) {
        if (typeof item === "number" && item % 2 === 0 && predicate(item)) {
            return item;
        }
    }
    return undefined;
}
const number = [1, 3, 7, 8, 10, 15];
const result = findFirstEven<number>(number, num => num > 5);
console.log(result);

const result2 = findFirstEven<number>([1, 3, 5, 7], num => num > 5);
console.log(result2); // undefined
