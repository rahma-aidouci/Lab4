const mean = require('./notation');

const scores = [1, 2, 3, 4, 5];
const avg = mean(scores);

console.log("Scores:", scores);
console.log("Average:", avg);

module.exports = { scores, avg }; 