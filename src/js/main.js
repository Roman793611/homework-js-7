let numbers = [1, 2, 3];
numbers[1] = 10;
console.log(numbers);

let strings = ["яблуко", "банан", "груша"];
strings.push("апельсин");
console.log(strings);

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log("Сума чисел:", sum);

let fiveNumbers = [4, 7, 1, 9, 3];
for (let i = 0; i < fiveNumbers.length; i++) {
    console.log(fiveNumbers[i]);
}

let words = ["сонце", "небо", "програмування", "код", "javascript"];
for (let i = 0; i < words.length; i++) {
    if (words[i].length > 5) {
        console.log(words[i]);
    }
}

let tenNumbers = [5, 12, 8, 21, 3, 17, 9, 14, 6, 10];
let max = tenNumbers[0];

for (let i = 1; i < tenNumbers.length; i++) {
    if (tenNumbers[i] > max) {
        max = tenNumbers[i];
    }
}
console.log("Максимальне число:", max);

for (let i = 0; i < tenNumbers.length; i++) {
    if (tenNumbers[i] % 2 === 0) {
        console.log("Парне число:", tenNumbers[i]);
    }
}
