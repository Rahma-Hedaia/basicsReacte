function getSecondSmallest(numbers) {

    let min = Infinity;
    let secondMin = Infinity;

    for (let i = 0; i < numbers.length; i++) {

        if (numbers[i] < min) {

            secondMin = min;
            min = numbers[i];

        } else if (numbers[i] < secondMin && numbers[i] !== min) {

            secondMin = numbers[i];

        }
    }

    return secondMin;
}

console.log(getSecondSmallest([10, 5, 72, 8]));