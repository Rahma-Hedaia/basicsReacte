function getDistinctNumbers(arr) {
  const distinctArray = [];
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (!distinctArray.includes(arr[i])) {
      distinctArray.push(arr[i]);
      count++;
    }
  }

  console.log(`The number of distinct numbers is ${count}`);
  console.log(`The distinct numbers are: ${distinctArray.join(" ")}`);
}

getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);