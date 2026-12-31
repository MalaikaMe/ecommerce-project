export interface Signup {
  name: string;
  email: string;
  password: string;
}
export interface Login {
  email: string;
  password: string;
}
export class Product {
  name: string = '';
  price: number = 0;
  category: string = '';
  description: string = '';
  image: string = '';
  color: string = '';
  id: string | undefined;
  quantity:undefined | number;
  productid:undefined | string;
  
}
export class Cart {
  name: string = '';
  price: number = 0;
  category: string = '';
  description: string = '';
  image: string = '';
  color: string = '';
  id: string |undefined;
  quantity:undefined | number;
  userid:string='';
  productid:string | undefined;
  
}
export class Order {
   price: number = 0;
  discount: number = 0;
  tax: number = 0;
  delivery: number = 0;
   total: number = 0;
  
}