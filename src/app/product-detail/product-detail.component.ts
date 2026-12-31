import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AddproductService } from '../services/addproduct.service';
import { Cart,  Product } from '../data-type';
import { CommonModule} from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  Productquantity:number=1;
   detailproduct: Product | undefined;
   removecart=false;
   cartdata:Product | undefined;
  constructor(private ActivatedRoute:ActivatedRoute,private addProductService:AddproductService){}
  ngOnInit(){
    let productId=this.ActivatedRoute.snapshot.paramMap.get('id')
   productId && this.addProductService.getProduct(productId).subscribe((result)=>
   this.detailproduct=result);

   let cartdata=localStorage.getItem('localdata');
   if(productId && cartdata){
    let items=JSON.parse(cartdata);
    items=items.filter((item:Product)=>productId==
    item.id?.toString());
   
   if(items.length){
    this.removecart=true;
   }}
    else{
      this.removecart=false;
    }
    let user=localStorage.getItem('user');
    if(user){
      let userId= user && JSON.parse(user).id;
      this.addProductService.getcartList(userId);
      this.addProductService.cartdata.subscribe((result)=>{
        let item=result.filter((item:Product)=>
        productId?.toString()===item.productid?.toString());
        if(item.length){
          this.cartdata=item[0];
          this.removecart=true;
        }
      })
    }
  }
  ProductHandle(val:string){
    if(this.Productquantity<20 && val==='max'){
      this.Productquantity+=1
  }else if(this.Productquantity>1 && val==='min'){
    this.Productquantity-=1;
  }
  }
  Addtocart(data:Product){
    if(this.detailproduct){
      this.detailproduct.quantity=this.Productquantity
      if(!localStorage.getItem('user')){
      this.addProductService.LocalAddtoCart(this.detailproduct);
      this.removecart=true;}  
      else{
        console.warn('user data logged in');
        let user=localStorage.getItem('user');
        let userid = user && JSON.parse(user).id;
        let cartdata:Cart = {
          ...this.detailproduct,
          userid,
          productid: this.detailproduct.id
        };
        delete cartdata.id
        this.addProductService.addtocart(cartdata).subscribe((user)=>{
        if(user){
          alert('product is added in')
        }});
        console.warn(cartdata)
        this.addProductService.getcartList(userid);
        this.removecart=true;
      }
    
      

    }
  }
  Removecart(productId:string | undefined){
    if(!localStorage.getItem('user')) {
      console.warn('remove from local');
      this.addProductService.LocalRemoveCart(productId);
      
    }
    else{
      let user=localStorage.getItem('user');
      let userid = user && JSON.parse(user).id;
      console.warn('remove from server',this.cartdata);
      const cartId = this.cartdata?.id;
      if (cartId) {
        this.addProductService.removeToCart(cartId).subscribe((result)=>{
          this.addProductService.getcartList(userid);
        });
      }

    }
  this.removecart=false;

  }

}
