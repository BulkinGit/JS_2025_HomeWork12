/*

*/
if (confirm("Почати тестування?")) {
  const arrNumbers = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 1);

  // arrNumbers.sort((a, b) => a - b);
  // let leftIndex = 0;
  let sortArr;
  let rightIndexLimit = arrNumbers.length;
  let countStep = 0;

  do {
    sortArr = false;
    for (let i = 1; i < rightIndexLimit; i += 1) {
      if (arrNumbers[i - 1] > arrNumbers[i]) {
        const step = arrNumbers[i - 1];
        arrNumbers[i - 1] = arrNumbers[i];
        arrNumbers[i] = step;
        sortArr = true;
        countStep += 1;
      }
    }
    rightIndexLimit -= 1;
  } while (sortArr);

  console.log(rightIndexLimit);

  document.write(
    `масив з 30-ти довільних елементів відсортовано бульбашковим методом - ${arrNumbers} <hr> кількість перестановок елементів -  ${countStep} разів`
  );
}
