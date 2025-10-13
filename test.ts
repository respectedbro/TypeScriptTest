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
  const discounted = price - (price * discount) / 100;
  return `Кроссовки ${product.title}, цена с учётом скидки ${discounted}$`;
};

console.log(getProductWithDiscount(product));
