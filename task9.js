function countGeneral(arr) {
  const distinctArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (!distinctArray.includes(arr[i])) {
      distinctArray.push(arr[i]);
    }
  }

  for (let i = 0; i < distinctArray.length; i++) {
    let occurrences = 0;

    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === distinctArray[i]) {
        occurrences++;
      }
    }

    console.log(`${distinctArray[i]}->${occurrences}`);
  }
}

countGeneral([1, 2, 3, 1, 3, 6]);