let counts = function (a) {
  let vowelCount = 0;
  let consonantCount = 0;
  let vowels = "aeiou";
  let consonant = "bcdfghjklmnpqrstuvwxyz";
  for (let i = 0; i < a.length; i++) {
    if (vowels.includes(a[i])) {
      vowelCount++;
    } else if (consonant.includes(a[i])) {
      consonantCount++;
    }
  }
  return `${vowelCount},${consonantCount}`;
};
console.log(counts("Hello World"));
