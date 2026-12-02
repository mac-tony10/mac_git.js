function findLargest(numbers) {
    if (numbers.length === 0) return null;
    let largest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) largest = numbers[i];
    }
    return largest;
}
console.log(findLargest([8, 7, 3, 6]))