const reverse_sequence = function (n) {
  let a = [];
  for (let i = n; i > 0; i--) {
    a.push(i);
  }
  return a;
};
console.log(reverse_sequence(5));
