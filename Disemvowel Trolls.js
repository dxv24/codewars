function disemvowel(str) {
  let vowels = "aeiouAEIOU";
  let newString = "";
  for (let i = 0; i < str.length; i++) {
    if (!vowels.includes(str[i])) newString += str[i];
  }
  return newString;
}
