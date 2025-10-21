const loop0UpTo10 = () => {
  for (i = 0; i < 10; i++)
    console.log(i)
};

const loop5to10 = () => {
  for (i = 5; i <= 10; i++)
    console.log(i)
};

// you do NOT need an if check
const loopEvenNumbersUpTo10 = () => {
  for (i = 0; i < 10; i += 2)
    console.log(i)
};

const countdown5to0 = () => {
  for (i = 5; i > -1; i--)
    console.log(i)
};

const loopUpToNum = (num) => {
  for (i = 0; i < num; i++)
    console.log(i)
};

const fizzbuzz = () => {
  for (let i = 1; i <= 100; i++) {
    let output = ""
    if (i % 3 === 0 && i % 5 === 0) {
      output = "fizzbuzz"
    } else if (i % 3 === 0) {
      output = "fizz"
    } else if (i % 5 === 0) {
      output = "buzz"
    }
    console.log(output || i)
  }
}

module.exports = {
  loop0UpTo10,
  loop5to10,
  loopEvenNumbersUpTo10,
  countdown5to0,
  loopUpToNum,
  fizzbuzz,
};
