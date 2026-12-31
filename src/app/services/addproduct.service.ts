import { EventEmitter, Injectable } from '@angular/core';
import { Cart, Product } from '../data-type';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AddproductService {
 cartdata=new EventEmitter<Product[]|[]>();
  constructor(private http: HttpClient, private router: Router) { }
  addProduct(data: Product) {
    return this.http.post('http://localhost:3000/products',
       data);
  }
  listProduct() {
    return this.http.get<Product[]>('http://localhost:3000/products');
  }
  deleteProduct(productId: string | undefined) {
    return this.http.delete(`http://localhost:3000/products/${productId}`);
  }
  getProduct(Id: string) {
    return this.http.get<Product>(`http://localhost:3000/products/${Id}`);
  } 
  updateProduct(data: Product) {
    return this.http.put(`http://localhost:3000/products/${data.id}`, data);
  
  }
  popularproduct() {
    return this.http.get<Product[]>('http://localhost:3000/products');
  }
  Trendyproduct() {
     return this.http.get<Product[]>('http://localhost:3000/products');
  }
  searchProduct(query: string) {
  return this.http.get<Product[]>(
    'http://localhost:3000/products'
  );
}
searchInput(query:string){
  return this.http.get<Product[]>(
    'http://localhost:3000/products'
  );
}
LocalAddtoCart(data:Product){
  let cartdata=[];
  let localdata=localStorage.getItem('localdata')
  if(!localdata){
    localStorage.setItem('localdata',
      JSON.stringify([data]));
      this.cartdata.emit([data]);
  }
  else{
    cartdata=JSON.parse(localdata);
    cartdata.push(data);
    localStorage.setItem('localdata', JSON.stringify(cartdata));
    this.cartdata.emit(cartdata);
  }

  
}
LocalRemoveCart(productId:string | undefined){
  let cartdata=localStorage.getItem('localdata');
  if(cartdata){
    let items: Product[] = JSON.parse(cartdata);
    items = items.filter((item: Product) => String(productId)
    !== String(item.id));
    console.warn(items)
    localStorage.setItem('localdata', 
      JSON.stringify(items));
  this.cartdata.emit(items);
  }

}
addtocart(data:Cart){
  return this.http.post('http://localhost:3000/cart',
       data);
  }
  getcartList(userid:string){
    this.http.get<Product[]>('http://localhost:3000/cart?userid='+userid,
    {observe:'response'}).subscribe((result)=>{
      console.warn("get cart list",result);
      if(result && result.body){
        this.cartdata.emit(result.body as Product[]);
      }
    })
  }
 removeToCart(cartId:string){
  return this.http.delete('http://localhost:3000/cart/'+cartId);  
 }
currentcart(){
  let user=localStorage.getItem('user');
  let userid = user && JSON.parse(user).id;
  return this.http.get<Cart[]>('http://localhost:3000/cart?userid='+userid);
 }
}
