function findShort(s) {
  var a = s.split(" ");
  var b = a[0].length;

  for (let i = 1; i < a.length; i++) {
    if (a[i].length < b) {
      b = a[i].length;
    }
  }

  return b;
}
