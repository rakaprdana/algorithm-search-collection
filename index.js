"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Data acak untuk Linear Search
const dataAcak = [42, 15, 8, 23, 4, 16];
const target1 = 23;
const hasilLinear = linearSearch(dataAcak, target1);
console.log(`Linear Search: Angka ${target1} ditemukan di indeks ${hasilLinear}`); // Output: 3
// Data wajib terurut untuk Binary Search
const dataUrut = [4, 8, 15, 16, 23, 42];
const target2 = 16;
const hasilBinary = binarySearch(dataUrut, target2);
console.log(`Binary Search: Angka ${target2} ditemukan di indeks ${hasilBinary}`); // Output: 3
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
function binarySearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;
    while (low < high) {
        const mid = Math.floor(low + (high - low) / 2);
        if (arr[mid] === target) {
            return mid;
        }
        else if (arr[mid] < target) {
            low = mid + 1;
        }
        else {
            high = mid - 1;
        }
    }
    return -1;
}
//# sourceMappingURL=index.js.map