//1

let str: string = "str";
const num: number = 12;
const bool: boolean = true;

//2

const sumArray = (numbers: number[]): number =>
  numbers.reduce((acc: number, item: number) => acc + item, 0);

const arr: number[] = [1, 2, 3, 4, 10];
const sumOfArr: number = sumArray(arr);

console.log(sumOfArr); // 20

//3

type Book = {
  title: string;
  author: string;
  pages: number;
};

const book: Book = {
  title: "LearnJS",
  author: "Name",
  pages: 100,
};

console.log(book);
