const whileToFor = () => {
  for (i = 0; i < 5; i++)
    console.log(i)
};

const continueGuardClause = () => {
  for (let i = 1; i < 5; i++) {
    if (i === 2) {
      console.log("Sure glad this isn't 2 or 3");
      continue;
    } else if (i === 3) {
      continue;
    }
    console.log(i);
  }
};

module.exports = {
  whileToFor,
  continueGuardClause,
};
