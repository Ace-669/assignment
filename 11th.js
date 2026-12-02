function main() {
  let val = 8;
  const pattern = [4, 5, 7];
  let index = 0;
  let result = "";

  while (val <= 100) {
    result += val + " ";
    val += pattern[index % 3];
    index++;
  }

  console.log(`Sequence: ${result}`);
}

main();