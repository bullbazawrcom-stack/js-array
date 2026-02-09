let arr = [10, 20, 30, 40];

function firstElement(array) {
  return array[0];
}

console.log(firstElement(arr)); // 10




let arr2 = [5, 15, 25, 35];

function lastElement(array) {
  return array[array.length - 1];
}

console.log(lastElement(arr2)); // 35




let numbers = [1, 2, 3, 4, 5];

function sumArray(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  return sum;
}

console.log(sumArray(numbers)); // 15




let animals = ["katt", "hund", "fugl", "fisk"];

function findBirdIndex(array) {
  return array.indexOf("fugl");
}

console.log(findBirdIndex(animals)); // 2




let numbers2 = [2, 5, 8, 2, 4, 2, 9];

function lastIndexOfTwo(array) {
  return array.lastIndexOf(2);
}

console.log(lastIndexOfTwo(numbers2)); // 5




let fruits = ["eple", "banan", "appelsin"];

function modifyFruits(array) {
  array.push("druer");   // legg til på slutten
  array.shift();         // fjern første element
  return array;
}

console.log(modifyFruits(fruits));
// ["banan", "appelsin", "druer"]




let numbers3 = [12, 5, 8, 1, 19, 3];

function sortNumbers(array) {
  return array.sort((a, b) => a - b);
}

console.log(sortNumbers(numbers3));
// Resultat: [1, 3, 5, 8, 12, 19]






let list1 = [1, 2, 3, 4, 5];
let list2 = [0, 1, 2, 3, 4];

function sumLists(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    result.push(arr1[i] + arr2[i]);
  }
  return result;
}

console.log(sumLists(list1, list2));
// Output: [1, 3, 5, 7, 9]
