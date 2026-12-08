let order = function (a) {
  for (let i = 0; i < a.length; i++) {
    console.log(a[i], a[i + 1]);
    if (a[i] > a[i + 1]) {
      return true;
    }
  }
  return false;
};
console.log(order("ac"));
