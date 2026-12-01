function repeatStr(n, s) {
  let result = "";
  if (n >= 0)
    for (let i = 1; i <= n; i++) {
      result += s;
    }
  return result;
}
