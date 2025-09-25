/*

*/

if (confirm("Почати тестування?")) {
  const names = [
    "Oleksandr",
    "Mariia",
    "Dmytro",
    "Olena",
    "Ivan",
    "Nataliia",
    "Andrii",
    "Olga",
    "Iryna",
    "Volodymyr",
    "Svitlana",
    "Serhii",
    "Anna",
    "Mykola",
    "Kateryna",
    "Yurii",
  ];

  const nameIndex = function (arr, name) {
    let start = 0;
    let end = arr.length - 1;
    while (start <= end) {
      const middle = Math.floor((start + end) / 2);
      if (arr[middle] === name) return middle;
      if (arr[middle] < name) start = middle + 1;
      else end = middle - 1;
    }
    return -1;
  };
  const nameIdx = nameIndex(names, "Olga");
  document.write(`елемент з іменем Olga в масиві присутній, знаходиться під індексом ${nameIdx}`);
}
