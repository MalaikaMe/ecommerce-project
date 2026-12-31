import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SellerService } from '../services/seller.service';
import { Login, Signup } from '../data-type';

@Component({
  selector: 'app-seller-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css'
})
export class SellerAuthComponent {
  showLoginForm: boolean = false;
  isLogInError: string = '';
  constructor(private sellerService: SellerService) {}
  ngOnInit(): void {
    this.sellerService.reloadSeller();
    this.sellerService.IsLogInError.subscribe((isError) => {
      if (isError) {
        this.isLogInError = 'Invalid email or password';
      } else {
        this.isLogInError = '';
      }
    });

  }

  onSubmit(object: Signup) {
    console.log(object);
    this.sellerService.sellersignup(object);
    
  }
  onLogin(object: Login) {
    console.log(object);
    this.sellerService.sellerLogin(object );
    }
    
  
  showLogin() {
    this.showLoginForm = true;
    this.isLogInError = '';


  }
  showSignup() {
    this.showLoginForm = false;
    this.isLogInError = '';
  }
}

