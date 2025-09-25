/*

*/

if (confirm("Почати тестування?")) {
  const arrNumbers = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 1);

  let leftIndex = 0;
  let rightIndexLimit = arrNumbers.length;
  let countStep = 0;

  while (leftIndex < rightIndexLimit) {
    let sortArr = false;
    for (let i = leftIndex + 1; i < rightIndexLimit; i += 1) {
      if (arrNumbers[i - 1] > arrNumbers[i]) {
        const step = arrNumbers[i - 1];
        arrNumbers[i - 1] = arrNumbers[i];
        arrNumbers[i] = step;
        sortArr = true;
        countStep += 1;
      }
    }
    if (!sortArr) break;
    rightIndexLimit -= 1;

    sortArr = false;
    for (let i = rightIndexLimit; i > leftIndex; i -= 1) {
      if (arrNumbers[i - 1] > arrNumbers[i]) {
        const step = arrNumbers[i - 1];
        arrNumbers[i - 1] = arrNumbers[i];
        arrNumbers[i] = step;
        sortArr = true;
        countStep += 1;
      }
    }
    if (!sortArr) break;
    leftIndex += 1;
  }

  document.write(
    `масив з 30-ти довільних елементів відсортовано бульбашковим (змішаним) методом - ${arrNumbers} <hr> кількість перестановок елементів -  ${countStep} разів`
  );
}
