//1
interface Task {
    title: string;
    deadline: string;
    priority?: string;
    description?: string;
}

const createTask = (obj: Required<Task>):Required<Task> => {
  return obj
};

const someTask = {title: 'title', deadline: 'tomorrow', priority: 'now', description: 'desc'};

console.log(createTask(someTask))


//2
type ProductCategory = 'electronics' | 'clothing' | 'food';

type ProductInfo = {
    name: string
    price: number
    stock: number
}

const products: Record<ProductCategory, ProductInfo> = {
    electronics: {name: 'laptop', price: 1000, stock: 50},
    clothing: {name: 'sneakers', price: 200, stock: 10},
    food: {name: 'snacks', price: 30, stock: 300}
};

console.log(products.food);

//3

interface Book {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    genres: string[];
}

const getBookSummary = (book: Pick<Book, 'title' | 'author' | 'publishedYear'>) => {
    return book;
};

const someBook: Book = {
    title: 'someTitle',
    author: 'someAuthor',
    isbn: '1233',
    publishedYear: 1989,
    genres: ['novels']
};


console.log(getBookSummary(someBook));

const sanitizeBookData = (book: Omit<Book, 'isbn'>): Omit<Book, 'isbn'> => {
    return {...book};
};
console.log(sanitizeBookData(someBook));

//4

type status = 'loading' | 'success' | 'error'

const excludeLoading = (status: Exclude<status, 'loading'>):string=> {
    return status
};

console.log(excludeLoading('success'))

excludeLoading('error');
excludeLoading('loading');




