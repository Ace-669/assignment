const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const num = Number(await rl.question("Enter non-negative integer: "));
  rl.close();

  let fact = 1;
  for (let i = 1; i <= num; i++) {
    fact *= i;
  }

  console.log(`Factorial of ${num} = ${fact}`);
}

main();