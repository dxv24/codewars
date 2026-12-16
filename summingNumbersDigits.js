let a = function sumDigits(number) {
  let newNumber = String(Math.abs(number));
  let sum = 0;
  for (let i = 0; i < newNumber.length; i++) {
    sum = sum + Number(newNumber[i]);
  }
  return sum;
};

console.log(a(55));
