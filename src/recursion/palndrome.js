function isPalandrome(str) {
  if (str.length <= 1) return true;

  const first = str[0];
  const last = str[str.length - 1];
  if (first !== last) return false;

  const newStr = str.substring(1, str.length - 1);
  return isPalandrome(newStr);
}

console.log(isPalandrome("assa"));
