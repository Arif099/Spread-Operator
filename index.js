// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const fruits = ['apple', 'banana', 'orange'];
const vegetables = ['carrot', 'broccoli', 'spinach'];

const food = [...fruits, ...vegetables];

for (const item of food) {
  console.log(`Item: ${item}`);
}
