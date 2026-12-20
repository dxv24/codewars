function squareDigits(num) {
  /*
input 8111181
output concat square of every digit
string
string.split
Number(string[i])
num *2

*/
  let a = String(num);

  let c = [];
  for (let i = 0; i < a.length; i++) {
    c.push(Number(a[i] ** 2));
  }
  return c.join("-");
}
console.log(squareDigits(9119));
