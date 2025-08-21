const arrStr = ["java", "script", " ", "hello", " ", "world", "!"];
let arrStrResult = "";

for (str of arrStr) {
    arrStrResult += str;
}
console.log(arrStrResult);

let arrStrResult2 = arrStr.join("");
console.log(arrStrResult2);

// ---------------------------------------------------------------

const cards = [
    "Карточка-1",
    "Карточка-2",
    "Карточка-3",
    "Карточка-4",
    "Карточка-5",
];

const cardToRemove = "Карточка-3";
const cardToInsert = "Карточка-6";
const cardToUpdate = "Карточка-4";

cards.splice(cards.indexOf(cardToRemove), 1);
cards.push(cardToInsert);
cards[cards.indexOf(cardToUpdate)] = "Upd Карточка-4";

console.log(cards);
