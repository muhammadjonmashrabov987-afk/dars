////1

// function array1(n) {
//   let arr = [];
//   for (let i = 0; i < n; i++) {
//     arr.push(2 * i + 1);
//   }
//   return arr;
// }

// console.log(array1(5)); 


//// 2

// function array2(n) {
//   let arr = [];
//   let x = 1;
//   for (let i = 0; i < n; i++) {
//     arr.push(x);
//     x *= 2;
//   }
//   return arr;
// }

// console.log(array2(5)); 



////3

// function array3(n, A, D) {
//   let arr = [A];
//   for (let i = 1; i < n; i++) {
//     arr.push(arr[i - 1] + D);
//   }
//   return arr;
// }

// console.log(array3(5, 3, 4)); 


//// 18

// function array18(arr) {
//   let last = arr[arr.length - 1];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < last) return arr[i];
//   }
//   return 0;
// }

// console.log(array18([5, 9, 3, 10])); 


//// 20

// function array20(arr, K, L) {
//   let sum = 0;
//   for (let i = K; i <= L; i++) sum += arr[i];
//   return sum;
// }

// console.log(array20([1,2,3,4,5], 1, 3)); 


//// 21

// function array21(arr, K, L) {
//   let sum = 0;
//   for (let i = K; i <= L; i++) sum += arr[i];
//   return sum / (L - K + 1);
// }

// console.log(array21([1,2,3,4,5], 1, 3));


//// 22

// function array22(arr, K, L) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (i < K || i > L) sum += arr[i];
//   }
//   return sum;
// }

// console.log(array22([1,2,3,4,5], 1, 3)); 




//// 23

// function array23(arr, K, L) {
//   let sum = 0, 
//   count = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (i < K || i > L) {
//       sum += arr[i];
//       count++;
//     }
//   }
//   return sum / count;
// }
// console.log(array23([1,2,3,4,5], 1, 3)); 
