function take(arr, n) {
  // Your code here
  //takes n number
  //returns first sequence of n
  //loop
  if (n >= 0) {
    let b = [];
    for (i = 0; i <= n; i++) {
      b.push(arr[i]);
    }
    return b;
  }
}

console.log(take([], 3));
