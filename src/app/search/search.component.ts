import { Component } from '@angular/core';
import { ActivatedRoute, CanActivate } from '@angular/router';
import { Product } from '../data-type';
import { AddproductService } from '../services/addproduct.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  searchResults: Product[] = [];

  constructor(
    private router: ActivatedRoute,
    private addProductService: AddproductService
  ) {}

  ngOnInit() {
    const searchitem = this.router.snapshot.paramMap.get('query');
    if (searchitem) {
      this.addProductService.searchInput(searchitem).subscribe((data) => {
        this.searchResults = data;
      });
    }
  }
}
