//1
class Person {
    name: string
    age: number
}

class Organization {
    name: string
    employees: number
}

const worker: Person = {
    name: 'Max',
    age: 30
}

const someOrganization: Organization = {
    name: 'Apple',
    employees: 1000
}

const printDetails = (type: Person | Organization): void => {
    if ('age' in type) {
        console.log(type.name)
    } else {
        console.log(type.name)
    }
}

printDetails(worker)
printDetails(someOrganization)

//2

const processInput = (value: string | number | null) => {
    if (typeof value === 'string') {
        return value.toUpperCase()
    } else if (typeof value === 'number') {
        return value * 10
    } else if (value === null) {
        return 'empty value'
    }
}
console.log(processInput(10))
console.log(processInput('hello'))
console.log(processInput(null))

//3

interface Car {
    startsEngine(): string
}

interface Bicycle {
    pedal(): string
}

const isCar = (vehicle: Car | Bicycle): vehicle is Car => {
    return (vehicle as Car).startsEngine !== undefined
}

const isBicycle = (vehicle: Car | Bicycle): vehicle is Bicycle => {
    return (vehicle as Bicycle).pedal !== undefined
}

const identifyVehicle = (vehicle: Car | Bicycle) => {
    if (isCar(vehicle)) {
        console.log(vehicle.startsEngine())
    }
    if (isBicycle(vehicle)) {
        console.log(vehicle.pedal())
    }
}

const bmw: Car = {
    startsEngine() {
        return "Запускаю двигатель";
    }
}
const bmx: Bicycle = {
    pedal() {
        return "крутанул педали";
    }
}

identifyVehicle(bmw);
identifyVehicle(bmx);