function powersOfTwo(n) {
  let a = [];
  if (n >= 0)
    for (i = 0; i <= n; i++) {
      a.push(2 * i);
    }
  return a;
}
console.log(powersOfTwo(5));
