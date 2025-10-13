//1

type Admin = {
    privileges: string[]
}
type User = {
    name: string,
    age: number
}

type AdminUser = Admin & User

const person: AdminUser = {
    name: 'Admin',
    age: 29,
    privileges: ['code', 'coffee', 'sleep']
}

//2

type Color = 'red' | 'green' | 'blue'

const setColor = (color: Color): string => {
    return `color - ${color}`
}

console.log(setColor('red'))
console.log(setColor('green'))

//3

interface Car {
    brand:string,
    model:string,
    horsepower:number,
}

interface ElectricCar extends Car{
    batteryCapacity:number
}

const myCar:ElectricCar = {
    brand: 'Tesla',
    model: 'Y',
    horsepower: 300,
    batteryCapacity: 100,
}

console.log(myCar)


