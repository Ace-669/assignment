function main() {
  let result = "";
  for (let i = 64; i >= 2; i /= 2) {
    result += i + " ";
  }
  console.log(`Sequence: ${result}`);
}

main();