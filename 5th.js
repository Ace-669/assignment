const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const input = await rl.question("Enter a character: ");
  rl.close();

  const ch = input.toLowerCase();
  if ("aeiou".includes(ch)) {
    console.log(`${input} is a vowel`);
  } else if (ch >= "a" && ch <= "z") {
    console.log(`${input} is a consonant`);
  } else {
    console.log("Invalid input");
  }
}

main();