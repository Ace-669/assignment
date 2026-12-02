const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let num = Number(await rl.question("Enter a number to transpose: "));
  rl.close();

  let transposed = 0;
  while (num > 0) {
    let rem = num % 10;
    transposed = transposed * 10 + rem;
    num = Math.floor(num / 10);
  }

  console.log(`Transposed value: ${transposed}`);
}

main();