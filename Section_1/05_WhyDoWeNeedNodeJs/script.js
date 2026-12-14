const fs = require("fs");

const text = fs.readFileSync("C:\\Users\\momla\\Desktop\\hello.txt"); // read

fs.writeFileSync("C:\\Users\\momla\\Desktop\\text.txt", "New text hi"); // write
fs.renameSync(
  "C:\\Users\\momla\\Desktop\\text.txt",
  "C:\\Users\\momla\\Desktop\\hello.txt",
); // rename

console.log(text.toString());
console.log("END");

const { exec } = require("child_process");

exec("start chrome"); // Start chrome from node
