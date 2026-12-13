function reverseArray(arr) {
  const reversed = [];

  for (let i = 0; i < arr.length; i++) {
    reversed[i] = arr[arr.length - 1 - i];
  }
  console.log(reversed.join(" "));
}

reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);