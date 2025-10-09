//1
var str = "str";
var num = 12;
var bool = true;
//2
var sumArray = function (numbers) {
    return numbers.reduce(function (acc, item) { return acc + item; }, 0);
};
var arr = [1, 2, 3, 4, 10];
var sumOfArr = sumArray(arr);
console.log(sumOfArr); // 20
var book = {
    title: "LearnJS",
    author: "Name",
    pages: 100,
};
console.log(book);
