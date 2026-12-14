let removemark = function removeExclamationMarks(s) {
  // input string with exclamationmarks
  //ouput remove exclamation marks
  // use for loop
  // loop each character and check its not !
  //print charcter without marks
  let b = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== "!") {
      b = b + s[i];
    }
  }
  console.log(b);
};
console.log(removemark("a!b!Bf!"));
