import { Component } from '@angular/core';
import { AddproductService } from '../services/addproduct.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, CommonModule],

  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  totalPrice: number|undefined;
  constructor(private addproductService: AddproductService) { }
  ngOnInit() {
    this.addproductService.currentcart().subscribe((result) => {
      console.log(result);
      let price = 0;
      result.forEach((item) => {
        if (item.quantity) {
          price += item.price * item.quantity;
        }
      });

      this.totalPrice = price + (price / 10) + (price / 10) + 100;
        console.log(this.totalPrice);
    });

  }
  onSubmit(shippingForm: any) {
    console.warn('Shipping Information:', shippingForm.value);
  }

}
