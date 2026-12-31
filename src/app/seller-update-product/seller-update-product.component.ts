import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../data-type';
import { AddproductService } from '../services/addproduct.service';


@Component({
  selector: 'app-seller-update-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seller-update-product.component.html',
  styleUrl: './seller-update-product.component.css'
})
export class SellerUpdateProductComponent {
updateMessage: string = '';
productData: Product | undefined;
  constructor(private route: ActivatedRoute, private addProductService: AddproductService,private router: Router) {}
    ngOnInit() {

    let productId = this.route.snapshot.paramMap.get('id');
    productId &&this.addProductService.getProduct(productId)
    .subscribe((data) => {
      this.productData = data;
      console.log(data);
    
    });
  }
  submit(data: Product) {

    console.log("Product Data:", this.productData);
    if (this.productData) {
    this.addProductService.updateProduct(data)
    .subscribe((result) => {
      console.log("Update Result:", result);
      this.updateMessage = 'Product updated successfully.';
      // Handle the update result
    });

  
  setTimeout(() => {
    this.router.navigate(['/seller-home']);
  }, 3000);
}
    
  
}
}