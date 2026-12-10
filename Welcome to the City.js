/*
array with ['john','smith'], 'pnhx','arizona
destruct 2 element then use template string
*/
function sayHello(name, city, state) {
  let [x, y] = name;

  return `Hello, ${x} ${y}! Welcome to ${city}, ${state}!`;
}
sayHello(["John", "Smith"], "Phoenix", "Arizona");
