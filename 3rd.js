const readline = require('node:readline/promises');
async function main() {
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const input = await rl.question('Enter an integer: ');
const num = Number(input);
rl.close();
if (num % 2 === 0) {
  console.log(`${num} is even`);   
} else {
  console.log(`${num} is odd`);
}}

main();