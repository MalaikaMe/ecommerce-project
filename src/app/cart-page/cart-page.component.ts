import { Component } from '@angular/core';
import { AddproductService } from '../services/addproduct.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cart, Order } from '../data-type';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent {

  cart: Cart[] | undefined;
  Order: Order = {
    price: 0,
    discount: 0,
    tax: 0,
    delivery: 0,
    total: 0
  };

  constructor(private addProductService: AddproductService) {}

  ngOnInit() {
    this.addProductService.currentcart().subscribe((result) => {
      console.log(result);
      this.cart = result;
      let price = 0;
      result.forEach((item) => {
        if (item.quantity) {
          price += item.price * item.quantity;
        }
      });
      this.Order.price = price;
      this.Order.discount = price / 10;
      this.Order.tax = price / 10;
      this.Order.delivery = 100;
      this.Order.total = price + (price / 10) + (price / 10)
       + 100;
       console.log(this.Order.total);
    });
  }

  checkout() {
    // Implement checkout logic here
    console.log('Checkout button clicked');
  }
}
