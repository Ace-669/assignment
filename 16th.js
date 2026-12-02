const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const start = Number(await rl.question("Enter start range: "));
  const end = Number(await rl.question("Enter end range: "));
  rl.close();

  let primes = "";

  for (let i = start; i <= end; i++) {
    if (i <= 1) continue;
    let isPrime = true;

    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes += i + " ";
    }
  }

  console.log(`Prime numbers: ${primes}`);
}

main();