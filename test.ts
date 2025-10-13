//1
type BasicProduct = {
  title: string;
  price: number;
};

type DiscountProduct = {
  discount: number;
};

type FeaturedProduct = BasicProduct & DiscountProduct;

const product: FeaturedProduct = {
  title: "Sneakers",
  price: 500,
  discount: 10,
};

const getProductWithDiscount = (product: FeaturedProduct): string => {
  const { title, price, discount } = product;
  const priceWithDiscount = price - (price * discount) / 100;
  return `Кроссовки ${title}. Цена: ${price}$. C учётом скидки ${priceWithDiscount}$`;
};

console.log(getProductWithDiscount(product));

//2

let someVar: unknown = true;

const showVarType = (variable: unknown): void => {
  if (typeof variable === "string") {
    console.log(`${variable} - строка`);
  }
  if (typeof variable === "number") {
    console.log(`${variable} - число`);
  } else {
    console.log("неизвестный тип");
  }
};

showVarType(someVar);

//3

type Admin = {
  role: "admin";
};

type User = {
  role: "user";
};

type Guest = {
  role: "guest";
};

type Person = Admin | User | Guest;

type Task = {
  title: string;
  isActive?: boolean;
  isPublic?: boolean;
  isHidden?: boolean;
};

function throwError(message: string): never {
  throw new Error(message);
}

const filterTasks = (tasks: Task[], person: Person): Task[] => {
  if (person.role === "admin") {
    return tasks;
  } else if (person.role === "guest") {
    return tasks.filter((task) => task.isPublic === true);
  } else if (person.role === "user") {
    return tasks.filter((task) => task.isActive === true);
  } else {
    return throwError(`Неизвестная роль ${person}`);
  }
};

const tasks: Task[] = [
  {
    title: "(User) Обычная задача",
    isActive: true,
    isPublic: true,
  },
  {
    title: "(User) задача",
    isActive: true,
    isHidden: true,
  },
  {
    title: "(User)Удалённая задача",
    isActive: true,
    isPublic: false,
  },
  {
    title: "Неактивная задача",
    isActive: false,
    isPublic: true,
  },
  {
    title: "(Admin) задача",
    isActive: false,
    isHidden: false,
    isPublic: false,
  },
];

const admin: Admin = { role: "admin" };
const user: User = { role: "user" };
const guest: Guest = { role: "guest" };

const noname: any = { role: "noname" };

console.log("Admin:", filterTasks(tasks, admin));
console.log("User:", filterTasks(tasks, user));
console.log("Guest:", filterTasks(tasks, guest));

console.log("NoName:", filterTasks(tasks, noname));
