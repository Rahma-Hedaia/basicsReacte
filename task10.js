function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    // نفترض إن أصغر عنصر في الجزء المتبقي موجود عند i
    let minIndex = i;

    // نبحث عن أصغر عنصر فعلي في باقي المصفوفة
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    // لو لقينا عنصر أصغر في مكان تاني، نبدله مع arr[i]
    if (minIndex !== i) {
      const temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
    }
  }

  return arr;
}

const input = [1, 0, 3, 6, 2, 5];
console.log(selectionSort(input));
// الناتج: [0, 1, 2, 3, 5, 6]