/*
input string
output number of string


c
*/
let a = "banana";
let c = 0;

for (let i = 0; i < a.length; i++) {
  if (a[i] === "a") {
    c++;
  }
}

console.log(c); // 3
