const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const terms = Number(await rl.question("Enter number of terms: "));
  rl.close();

  let a = 1;
  let b = 1;
  let result = "";

  for (let i = 0; i < terms; i++) {
    result += a + " ";
    let next = a + b;
    a = b;
    b = next;
  }

  console.log(`Fibonacci Series: ${result}`);
}

main();