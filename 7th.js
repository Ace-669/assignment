const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const start = Number(await rl.question("Enter start range: "));
  const end = Number(await rl.question("Enter end range: "));
  rl.close();

  let result = "";
  for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {
      result += i + " ";
    }
  }

  console.log(`Even numbers: ${result}`);
}

main();