/*
input = a number
output - armstrong number or not
in true or false
for
if
enter number
then its size 3 so make every number count with power of 3
a[i] *
*/
let armstrong = function (a) {
  let sum = 0;
  let temp = a;

  while (temp > 0) {
    let digit = temp % 10;
    console.log(digit);
    sum = sum + digit ** 3;
    console.log(sum);
    temp = temp / 10;
    console.log(temp);
  }
  if (sum === a) {
    return true;
  }
  return false;
};
armstrong(153);
