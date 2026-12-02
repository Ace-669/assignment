const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("1. To Convert Fahrenheit to Celsius");
  console.log("2. To Convert Celsius to Fahrenheit");
  const choice = Number(await rl.question("Enter option (1 or 2): "));

  if (choice === 1) {
    const f = Number(await rl.question("Enter temperature in Fahrenheit: "));
    const c = (f - 32) * (5 / 9);
    console.log(`Celsius: ${c.toFixed(2)}`);
  } else if (choice === 2) {
    const c = Number(await rl.question("Enter temperature in Celsius: "));
    const f = (c * 9) / 5 + 32;
    console.log(`Fahrenheit: ${f.toFixed(2)}`);
  } else {
    console.log("Invalid option");
  }

  rl.close();
}

main();