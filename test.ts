//1

enum ProductCategory {
    Electronics,
    Books,
    Clothing
}

const getCategoryDiscount = (category: ProductCategory): number => {
    switch (category) {
        case ProductCategory.Books:
            return 10;
        case ProductCategory.Electronics:
            return 5;
        case ProductCategory.Clothing:
            return 0;
        default:
            return 0
    }
}

console.log(getCategoryDiscount(ProductCategory.Books));

//2

enum DifficultyLevel {
    Easy = 'Easy',
    Medium = 'Medium',
    Hard = 'Hard'
}

const getTimeLimit = (level: DifficultyLevel): number => {
    switch (level) {
        case DifficultyLevel.Easy:
            return 10;
        case DifficultyLevel.Medium:
            return 20;
        case DifficultyLevel.Hard:
            return 30;
    }
}

console.log(DifficultyLevel.Hard)

//3

enum ShippingStatus {
    Pending,
    Shipped,
    Delivered,
    Returned
}

const getStatusMessage =(status:ShippingStatus) => {
    switch (status) {
        case ShippingStatus.Pending:
           return  'Ожидает подтверждения'
        case ShippingStatus.Shipped:
            return 'В пути'
        case ShippingStatus.Delivered:
            return 'Доставлено'
        case ShippingStatus.Returned:
            return 'Возврат'

    }
}

console.log(getStatusMessage(ShippingStatus.Shipped))

