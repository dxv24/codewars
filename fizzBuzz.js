/*
input -  10
output - if its can multiply by 3 and 5 
use for loop to rotate 
then check with modulo operator
if else
*/
let fizBuzz = function (a) {
  for (let i = 1; i <= a; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("fizzbuzz");
    } else if (i % 3 === 0) {
      console.log("fizz");
    } else if (i % 5 === 0) {
      console.log("buzz");
    } else {
      console.log(i);
    }
  }
};
fizBuzz(10);
