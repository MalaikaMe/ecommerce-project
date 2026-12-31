import { Component } from '@angular/core';
import { AddproductService } from '../services/addproduct.service';
import { Product } from '../data-type';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; 



@Component({
  selector: 'app-seller-home',
  standalone: true,
  imports: [FontAwesomeModule,CommonModule,FormsModule,RouterModule],
  templateUrl: './seller-home.component.html',
  styleUrl: './seller-home.component.css'
})
export class SellerHomeComponent {
  productitem: undefined | Product[];
  messageshow:string = '';
  
  deleteIcon = faTrash;
editIcon = faEdit;
  
  constructor(private addProductService: AddproductService) {}
  ngOnInit() {
    this.listProduct();
  }
  listProduct() {
    this.addProductService.listProduct()
    .subscribe((result) => {
      if (result) {
        this.productitem = result; // Assuming 'name' is a property of Product
      }
    });
  }
  deleteProduct(productId: string | undefined) {
  if (!productId) {
    return;
  }

  this.addProductService.deleteProduct(productId).subscribe(() => {
    this.messageshow = 'Product deleted successfully';

    this.addProductService.listProduct().subscribe((result) => {
      if (result) {
        this.productitem = result;
      }
    });

    setTimeout(() => {
      this.messageshow = '';
    }, 3000);
  });
}

}
