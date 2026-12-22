function XO(str) {
  //code here
  //input a string
  //output boolean
  // ooxoxo
  //loop string
  //checks if it includes and increase counter
  //includes for x and o
  //compare that counter
  // return true of false
  let count1 = 0;
  let count2 = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i].includes("o")) {
      count1++;
    }
    if (str[i].includes("x")) {
      count2++;
    }
  }
  if (count1 === count2) {
    return true;
  } else {
    return false;
  }
}
console.log(XO("xxo"));
