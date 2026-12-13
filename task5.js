function assignGrades(scores) {
  const best = Math.max(...scores);

  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];
    let grade = "";

    if (score >= best - 10) {
      grade = "A";
    } else if (score >= best - 20) {
      grade = "B";
    } else if (score >= best - 30) {
      grade = "C";
    } else if (score >= best - 40) {
      grade = "D";
    } else {
      grade = "F";
    }

    console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
  }
}

assignGrades([40, 55, 70, 58]);