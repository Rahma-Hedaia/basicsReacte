function analyzeScores(scores) {
  let sum = 0;

  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }

  const average = sum / scores.length;

  let aboveCount = 0;
  let belowCount = 0;
  let equalCount = 0;

  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > average) {
      aboveCount++;
    } else if (scores[i] < average) {
      belowCount++;
    } else {
      equalCount++;
    }
  }

  console.log(`Above average: ${aboveCount}`);
  console.log(`Below average: ${belowCount}`);
  console.log(`Equal average: ${equalCount}`);
}

analyzeScores([8, 5, 1, 3]);