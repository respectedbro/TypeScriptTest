//1

class Employee {
    private name: string
    private position: string
    protected salary: number

    constructor(name: string, position: string, salary: number) {
        this.name = name
        this.position = position
        this.salary = salary
    }

    showInfo(): void {
        console.log(`имя: ${this.name}, должность: ${this.position}, оклад: ${this.salary}`)
    }
}

class Manager extends Employee {
    public department: string

    constructor(name: string, position: string, salary: number, department: string) {
        super(name, position, salary)

        this.department = department
    }

    managerInfo() {
        super.showInfo()
        console.log(`отдел: ${this.department}`)
    }

}

const worker = new Manager('Max', 'менеджер', 290, 'продажи')

worker.managerInfo()

//2

abstract class Employee2 {
    abstract calculateSalary(): number

}

class FullTimeEmployee extends Employee2 {
    salary: number
    bonus: number

    constructor(salary: number, bonus: number) {
        super()
        this.salary = salary
        this.bonus = bonus

    }


    calculateSalary(): number {
        console.log(`зп с учётом премии ${this.salary + this.bonus}`)
        return this.salary + this.bonus
    }
}


class Freelancer extends Employee2 {
    hourlyRate: number
    hoursWorked: number

    constructor(hourlyRate: number, hoursWorked: number) {
        super()
        this.hourlyRate = hourlyRate
        this.hoursWorked = hoursWorked
    }

    calculateSalary(): number {
        console.log(`зп: ${this.hourlyRate * this.hoursWorked}`)
        return this.hourlyRate * this.hoursWorked
    }
}

const fullTimeEmp = new FullTimeEmployee(200, 100)
const freelancer = new Freelancer(400, 180)

freelancer.calculateSalary()

fullTimeEmp.calculateSalary()

//3

interface Dictionary {
    [key: string]: any
}

class MultiLanguageDictionary {
    private dictionary: Dictionary = {}

    addWord(language: string, word: string, translation: any): string {
        if (!this.dictionary[language]) {
            this.dictionary[language] = {};
        }
        this.dictionary[language][word] = translation
        return `${word} добавлено`
    }

    wordTranslation(language: string, word: string): any {
        return this.dictionary[language][word];
    }
}

const myDictionary = new MultiLanguageDictionary();

console.log(myDictionary.addWord('eng', 'dog', 'собакен'))
console.log(myDictionary.addWord('eng', 'cat', 'кот'))
console.log(myDictionary.addWord('eng', 'house', 'дом'))

console.log(myDictionary.wordTranslation('eng', 'dog'))
console.log(myDictionary.wordTranslation('eng', 'cat'))
console.log(myDictionary.wordTranslation('eng', 'house'))