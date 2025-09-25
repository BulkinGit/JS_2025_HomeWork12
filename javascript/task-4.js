/*

*/

if (confirm("Почати тестування?")) {
  const arrNumbers = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 1);

  console.log(arrNumbers);
  const sortNumArr = function (arrNumbers) {
    let step = 0;
    // let arrStep = [];
    for (let num = 1; num < arrNumbers.length; num += 1) {
      const currentNum = arrNumbers[num];
      let sortNum = num - 1;
      while (sortNum >= 0 && arrNumbers[sortNum] > currentNum) {
        arrNumbers[sortNum + 1] = arrNumbers[sortNum];
        sortNum = sortNum - 1;
        step += 1;
      }
      arrNumbers[sortNum + 1] = currentNum;
      document.write(`Крок ${num}:<br>`, arrNumbers.slice());
    }
    return step;
  };
  const countStep = sortNumArr(arrNumbers);

  document.write(
    `масив з 30-ти довільних елементів відсортовано методом включеннями - ${arrNumbers} <hr> кількість перестановок елементів -  ${countStep} разів`
  );
}
