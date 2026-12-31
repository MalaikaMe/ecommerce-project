import { Component, OnInit } from '@angular/core';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { AddproductService } from '../services/addproduct.service';
import { Product } from '../data-type';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgbCarouselModule, CommonModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  popularproducts: Product[] = [];
  trendyproducts: Product[] = [];

  constructor(private addProductService: AddproductService) {}

  ngOnInit(): void {
    this.addProductService.popularproduct().subscribe((result) => {
      if (result) {
        this.popularproducts = result.slice(0, 7); // Limit to 3 products 
      }
    });
    this.addProductService.Trendyproduct().subscribe((result) => {
      if (result) {
        this.trendyproducts = result.slice(0, 7); // Limit to 3 products
      }
    });
  }

  
}
