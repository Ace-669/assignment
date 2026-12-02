const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const nums = [];
  for (let i = 0; i < 5; i++) {
    const input = await rl.question("Enter and integer");
    nums.push(Number(input));
  }
  rl.close();

  let largest = nums[0];
  let smallest = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) largest = nums[i];
    if (nums[i] < smallest) smallest = nums[i];
  }

  console.log(`Largest integer ${largest}`);
  console.log(`Smallest integer ${smallest}`);
}

main();