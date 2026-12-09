/*
check  string is anagram or not
input - two string
output - true if its anagram
        false if its not an anagram
for loop
if one[0]=== two[0]



*/
let a = function (one, two) {
  //for (let i = 0; i <= one.length; i++) {
  if (one.length != two.length) {
    return false;
  }
  let emptyObject = {};
  for (let i of one) {
    emptyObject = 0;
    if (!emptyObject[i]) {
      emptyObject[i] = 0;
    }
    emptyObject[i] = emptyObject[i] + 1;
  }
  console.log(emptyObject);
  return true;
};
console.log(a("elbow", "below"));
