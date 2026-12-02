function main() {
  let result = "";
  for (let i = 1; i <= 200; i *= 3) {
    result += i + " ";
  }
  console.log(`Sequence: ${result}`);
}

main();