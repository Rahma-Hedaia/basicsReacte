function containsValue(numbers, target) {

    for (let i = 0; i < numbers.length; i++) {

        if (numbers[i] == target) {
            console.log("Yes");
            return;
        }
    }

    console.log("No");
}

containsValue([10, 5, 72, 8], 5);