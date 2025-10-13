//1
const users: [string, number][] = [
  ["Alex", 30],
  ["Nik", 22],
];

const displayUser = (user: [string, number]): string => {
  const [name, age] = user;
  return `Имя: ${name}. Возраст: ${age}`;
};

users.forEach((user) => console.log(displayUser(users)));

//2
type Book = {
  title: string;
  author: string;
  year?: number;
  isAvailable: boolean;
};

const book1: Book = {
  title: "BOOK1",
  author: "Author Book",
  year: 1998,
  isAvailable: false,
};

const book2: Book = {
  title: "BOOK2",
  author: "Author Book2",
  isAvailable: true,
};

const book3: Book = {
  title: "BOOK2",
  author: "Author Book2",
  year: 2005,
  isAvailable: true,
};

const showAvailableBook = (book: Book): string => {
  if (!book.isAvailable) {
    return "Книга не доступна";
  }
  if (book.year) {
    return `год издания: ${book.year}`;
  } else {
    return "Книга доступна, год не известен";
  }
};
console.log(showAvailableBook(book2));
console.log(showAvailableBook(book1));
console.log(showAvailableBook(book3));

//3

const info = "Hello World";
const arrInfo = ["test1", "test2", "test3"];

const showInfo = (info: string | string[]): void => {
  if (typeof info === "string") {
    console.log(info);
  } else {
    info.forEach((item) => console.log(item));
  }
};

showInfo(arrInfo);
showInfo(info);
