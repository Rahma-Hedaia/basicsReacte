function calculateEven(numbers) {

    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {

        if (numbers[i] % 2 === 0) {
            sum += numbers[i];
        }

    }

    return sum;
}
console.log(calculateEven([10, 5, 72, 8]));