function isPalindrome(x) {
  // your code here
  for (let i = 0; i < x.length; i++) {
    if (x[i] !== x.length - 1 - i) {
      return true;
    }
  }
  return false;
}

console.log(isPalindrome("hello"));
