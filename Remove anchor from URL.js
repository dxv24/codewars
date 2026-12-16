let x = function removeUrlAnchor(url) {
  // TODO: complete
  let a = url.split("#");

  let b = a[0];
  return b;
};
console.log(x("www.codewars.com#about"));
