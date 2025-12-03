const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function FindArea(base, hight) {
  return 0.5 * base * hight;
}

rl.question("Base : ", (b) => {
  rl.question("Hight : ", (h) => {
    console.log(`Area : `, FindArea(b, h));
    rl.close();
  });
});
