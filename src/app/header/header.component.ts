import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Product } from '../data-type';
import { AddproductService } from '../services/addproduct.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule,],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuType: string = 'default';
  sellerName: string = '';
  searchResults: undefined | Product[] = undefined;
  userName:string='';
  cartitem=0;
  constructor(private router: Router,private addProductService: AddproductService) { }
  ngOnInit(): void {
    this.router.events.subscribe((val: any) => {
      if(!val.url){
        return;
      }
      console.log(val.url);
      if (
        val.url.includes('seller-auth') ||
        val.url.includes('seller-home') ||
        val.url.includes('add-product') ||
        val.url.includes('lists-product')
      ) {
        console.log("Seller Area")
        this.menuType = 'seller';
        let sellerStore = localStorage.getItem('seller');
        if (sellerStore) {
          let sellerData = JSON.parse(sellerStore);
          this.sellerName = sellerData.name;
        }
      }
      else if(localStorage.getItem('user')){
        this.menuType='user';
        let userstore=localStorage.getItem('user');
        if(userstore){
          let userdata=userstore && JSON.parse(userstore)
          this.userName=userdata.name
           this.addProductService.getcartList(userdata.id);
        }
      }
      else {
        console.log("Outside Area")
        this.menuType = 'default';
      }
    });
    let cartdata=localStorage.getItem('localdata');
    if(cartdata){
      this.cartitem=JSON.parse(cartdata).length
    }
    else{
      this.cartitem=0;
    }
    this.addProductService.cartdata.subscribe((item)=>{
      this.cartitem=item.length;
    })
  }
  logout() {
    localStorage.removeItem('seller');
    this.router.navigate(['/']);
  }
  UserLogout(){
    localStorage.removeItem('user');
    this.router.navigate(['/user-auth'])
    this.addProductService.cartdata.emit([]);
  }
   searchProduct(query: KeyboardEvent) {
  const inputElement = query.target as HTMLInputElement;
  const searchText = inputElement.value.toLowerCase();

  console.log('Search:', searchText);

  this.addProductService.searchProduct(searchText)
  .subscribe((result) => {

    this.searchResults = result.filter(product =>
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.color.toLowerCase().includes(searchText)
    ).slice(0, 5);

    console.log('Result:', this.searchResults);
  });
}
   hideSearchResults() {
  this.searchResults = undefined;
}
searchInput(query: string) { 
  this.router.navigate(['/search',query])

}


redirecttoDetail(id: string | undefined) {
  if (!id) {
    return;
  }
  this.router.navigate(['/product-detail/' + id]);
}
}