const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const marksList = [];

  for (let i = 0; i < 5; i++) {
    const marks = await rl.question(`Enter marks for subject `);
    marksList.push(Number(marks));
  }

  rl.close();

  let totalMarks = 0;

  for (let i = 0; i < marksList.length; i++) {
    totalMarks += marksList[i];
  }

  const percentage = (totalMarks / 500) * 100;

  console.log(`Total marks ${totalMarks} / 500`);
  console.log(`Percentage ${percentage.toFixed(2)} %`);
  console.log(`Overall grade ${getGrade(percentage)}`);
}

function getGrade(percentage) {
  if (percentage >= 90) {
    return "A";
  } else if (percentage >= 80) {
    return "B";
  } else if (percentage >= 70) {
    return "C";
  } else if (percentage >= 60) {
    return "D";
  } else {
    return "F";
  }
}

main();