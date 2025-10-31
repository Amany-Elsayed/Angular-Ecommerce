export interface Iproduct {
    id: number;
    name: string;
    quantity: number;
    price: number;
    img: string;
    catId: number
}

export interface ICartItem extends Iproduct {
  count: number;
}