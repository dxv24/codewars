function fakeBin(x) {
  let a = "";
  for (let i = 0; i < x.length; i++) {
    if (Number(x[i]) >= 5) {
      a = a + "1";
    } else {
      a = a + "0";
    }
  }
  return a;
}
