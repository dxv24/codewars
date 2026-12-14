// input = array of geese
//output = remove all the geese out of array and return without it
// [a,b];
// loop arrya
// if a[i]!== a
let filterOutGeese = function (a, b) {
  let x = [...a, ...b];
  let c = [];
  for (let i = 0; i < x.length; i++) {
    if (
      x[i] !== "African" &&
      x[i] !== "Roman Tufted" &&
      x[i] !== "Toulouse" &&
      x[i] !== "Pilgrim" &&
      x[i] !== "Steinbacher"
    ) {
      c.push(x[i]);
    }
  }
  console.log(c);
};
console.log(
  filterOutGeese(
    ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"],
    [
      "Mallard",
      "Hook Bill",
      "African",
      "Crested",
      "Pilgrim",
      "Toulouse",
      "Blue Swedish",
    ],
  ),
);
