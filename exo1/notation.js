function mean(scores) {
  let total = 0;

  for (let i = 0; i < scores.length; i++) {
    total = total + scores[i]; 
  }
  let average = total / scores.length;

  return average;
}

module.exports = mean;
