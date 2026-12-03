let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15];
/*
input- array of positive and negative
output- sum of possitive and sum of negative
for loop
if
add sum
*/
let sumPositive = 0;
let sumNegative = 0;
for (let i = 0; i < a.length; i++) {
  if (a[i] > 0) {
    sumPositive++;
  } else if (a[i] < 0) {
    sumNegative += a[i];
  }
}
console.log([sumPositive, sumNegative]);
