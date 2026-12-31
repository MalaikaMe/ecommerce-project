import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AddproductService } from '../services/addproduct.service';
import { Product } from '../data-type';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './seller-add-product.component.html',
  styleUrl: './seller-add-product.component.css'
})
export class SellerAddProductComponent {

  productMessage: string = '';

  constructor(
    private addproductService: AddproductService,
    private router: Router
  ) {}

  ngOnInit() {

  }

  addProduct(data: Product) {

    this.addproductService.addProduct(data).subscribe
    ((result) => {

      console.log(result);

      if (result) {
        this.productMessage = 'Product is added successfully';

        setTimeout(() => {
          this.router.navigate(['/seller-home']);
        }, 3000);
      }

    });
  }
}