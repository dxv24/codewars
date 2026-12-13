let letterOccurance = function (inputString) {
  let result = {};
  for (let i = 0; i < inputString.length; i++) {
    if (!result[inputString[i]]) {
      result[inputString[i]] = 0;
    }
    result[inputString[i]] = result[inputString[i]] + 1;
  }
  return result;
};
console.log(letterOccurance("deven"));
