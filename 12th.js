const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const num = Number(await rl.question("Enter table number: "));
  const limit = Number(await rl.question("Enter limit: "));
  rl.close();

  for (let i = 1; i <= limit; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}

main();