function validatePIN(pin) {
  //return true or falseif((
  if (pin.length === 4 || pin.length === 6) {
    return true;
  } else {
    return false;
  }
}

console.log(validatePIN("123fg4"));
