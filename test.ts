//1
interface Task {
    title: string;
    deadline: string;
    priority?: string;
    description?: number;
}

const createTask = (obj: Required<Task>): void => {
    console.log(obj);
};

const someTask = {title: 'title', deadline: 'tomorrow', priority: 'now', description: 122};

createTask(someTask);

//2
type ProductCategory = {
    electronics: string
    clothing: string
    food: string
}

type ProductInfo = {
    name: string
    price: number
    stock: number
}