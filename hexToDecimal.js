function hexToDec(hexString) {
  //your code here
  //loop reverse string
  // hexString[4] = 7
  // length of string a = i - 4
  // 7 * (16 ** a)
  // sum = 7
  // sum
  let series = "0123456789ABCDEF";
  let sum = 0;
  for (let i = 0; i < hexString.length; i++) {
    let a = hexString.length - (i + 1);
    let b = series.indexOf(hexString[i]);
    let c = b * 16 ** a;
    sum = sum + c;
  }
  return sum;
}
console.log(hexToDec("6CA7"));
