//1

const userName: { name: string; surname: string } = {
    name: 'alex',
    surname: 'Dil',
}

const userAddress: { address: string; houseNum: number } = {
    address: 'Broadway',
    houseNum: 22,
}

const merge = <T, U>(obj1: T, obj2: U): T & U => {
    return {...obj1, ...obj2}
}

console.log(merge(userName, userAddress))

//2

interface Dictionary<T> {
    [key: string]: T
}

const createDictionary = <T>(): Dictionary<T> => {
    return {}
}

const addToDictionary = <T>(
    dict: Dictionary<T>,
    key: string,
    value: T
): Dictionary<T> => {
    return {...dict, [key]: value}
}

const removeFromDictionary = <T>(dict: Dictionary<T>, key: string): Dictionary<T> => {
    const newDict = {...dict}
    delete newDict[key]
    return newDict
}

let myDict: Dictionary<string> = {}
myDict = addToDictionary(myDict, 'cat', 'кот')
myDict = addToDictionary(myDict, 'dog', 'пёс')

console.log(myDict)

myDict = removeFromDictionary(myDict, 'cat')
console.log(myDict);

//3

const filterArray = <T>(arr: T[], typeItem: (item: T) => boolean): T[] => {
    const res: T[] = [];

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i]

        if (typeItem(item)) {
            res.push(item)
        }
    }

    return res
}

const nums = [12, 42, 15, 10, 5]

const evNums = filterArray(nums, (num) => {
    return num % 2 === 0
})

console.log(evNums)

const cars = [
    {car: 'bmw', country: 'germany'},
    {car: 'vw', country: 'germany'},
    {car: 'niva', country: 'russia'},

]

const germanyCars = filterArray(cars, (car) => {
    return car.country === 'germany'
})

console.log(germanyCars)