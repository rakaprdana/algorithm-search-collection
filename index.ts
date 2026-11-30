function linearSearch(arr: number[], target: number): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}

function binarySearch(arr: number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

function binarySearchWithRange(
  arr: number[],
  low: number,
  high: number,
  target: number,
): number {
  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

function exponentialSearch(arr: number[], target: number): number {
  const n = arr.length;

  if (n === 0) return -1;
  if (arr[0] === target) return 0;
  // if (n === target) return 0

  let i = 1;

  // while (i <n && arr[i]=== target)
  while (i < n && arr[i] <= target) {
    i *= 2;
  }

  // binarySearchWithRange(arr, 0, arr.lenght-1, target)
  let binaryResult = binarySearchWithRange(
    arr,
    Math.floor(i / 2),
    Math.min(i, n - 1),
    target,
  );

  return binaryResult;
}

function tenarySearch(arr: number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid1 = Math.floor(low + (high - low) / 3);
    const mid2 = Math.floor(high - (high - low) / 3);

    if (arr[mid1] === target) return mid1;
    if (arr[mid2] === target) return mid2;

    if (target < arr[mid1]) {
      high = mid1 - 1;
    } else if (target > arr[mid2]) {
      low = mid2 + 1;
    } else {
      low = mid1 + 1;
      high = mid2 - 1;
    }
  }

  return -1;
}

// Data acak untuk Linear Search
const dataAcak = [42, 15, 8, 23, 4, 16];
const target1 = 23;
const hasilLinear = linearSearch(dataAcak, target1);
console.log(
  `Linear Search: Angka ${target1} ditemukan di indeks ${hasilLinear}`,
); // Output: 3

// Data wajib terurut untuk Binary Search
const dataUrut = [4, 8, 15, 16, 23, 42];
const target2 = 16;
const hasilBinary = binarySearch(dataUrut, target2);
console.log(
  `Binary Search: Angka ${target2} ditemukan di indeks ${hasilBinary}`,
); // Output: 3

const data3 = [2, 3, 4, 10, 40, 55, 70, 85, 99];
console.log("Exponential Search (JS):", exponentialSearch(data3, 55)); // Output: 3

const data4 = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log("Ternary Search (JS):", tenarySearch(data4, 13)); // Output: 6
