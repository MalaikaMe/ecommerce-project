import { Component } from '@angular/core';
import { Cart,Signup,Login, Product } from '../data-type';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { AddproductService } from '../services/addproduct.service';
@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './user-auth.component.html',
  styleUrl: './user-auth.component.css'
})
export class UserAuthComponent {
  showLoginForm:boolean=false;
  loginError:string='';

  constructor(
    private UserService: UserService,
    private addProductService: AddproductService
  ) {}

  ngOnInit(): void {
    this.UserService.UserReload();
    this.UserService.IsLogInError.subscribe((Iserror) => {
      if (Iserror) {
        this.loginError = 'Invalid email and password';
      } else {
        this.loginError = '';
      }
    });
  }
  Signup(data:Signup){
    console.warn(data)
    this.UserService.Usersignup(data)
  }
  Login(data:Login){
    console.warn(data)
    this.UserService.userLogin(data)
    this.localdatatoRemotecart();
  }
  showLogin(){
    this.showLoginForm=true;
  }
 showSignup(){
  this.showLoginForm=false;
 }
  localdatatoRemotecart(){
    const data = localStorage.getItem('localdata');
        const user = localStorage.getItem('user');
    const userId = user ? JSON.parse(user).id : null;

    if (!data) return;

    const cartdataList: Product[] = JSON.parse(data);

    if (!userId) {
      localStorage.removeItem('localdata');
      return;
    }

    cartdataList.forEach((product: Product, index) => {
      const cartdata: Cart = {
        ...product,
        productid: product.id,
        userid: userId
      };
      delete cartdata.id;

      setTimeout(() => {
        this.addProductService.addtocart(cartdata).subscribe
        ((result: any) => {
          if (result) {
            console.warn('data is stored in remote cart');
          }

          if (index === cartdataList.length - 1) {
            localStorage.removeItem('localdata');
          }
        });
      }, index * 100);
    });
    setTimeout(() => {
      this.addProductService.getcartList(userId);
    }, 2000);
    
  }
}
