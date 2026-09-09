function sumOfDigits(num) {
  if (num < 10) return num;
  const newNum = Math.floor(num / 10);
  const lastNum = num % 10;
  console.log(newNum, lastNum);

  return sumOfDigits(newNum) + lastNum;
}

console.log(sumOfDigits(1223));
