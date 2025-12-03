const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function FindArea(width, hight) {
  return width * hight;
}

rl.question("Width : ", (w) => {
  rl.question("Hight : ", (h) => {
    console.log(`Area : `, FindArea(w, h));
    rl.close();
  });
});
