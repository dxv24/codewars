function nbDig(n, d) {
  // your code
  //input integer from 0 to n
  //outout number of 1 and
  //loop each element and get a square
  let count = 0;
  for (let i = 0; i <= n; i++) {
    var a = String(i ** 2);
    for (let j = 0; j < a.length; j++) {
      if (a[j].includes(String(d))) {
        count++;
      }
    }
  }
  console.log(count);
}
nbDig(10, 1);
