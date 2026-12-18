function openOrSenior(data) {
  // ...
  //input take an arraya
  let a = [];

  for (i = 0; i < data.length; i++) {
    if (data[i][0] >= 55 && data[i][1] > 7) {
      a.push("Senior");
    } else {
      a.push("Open");
    }
  }
  return a;
}
console.log(
  openOrSenior([
    [18, 20],
    [45, 2],
    [61, 12],
    [37, 6],
    [21, 21],
    [78, 9],
  ]),
);
