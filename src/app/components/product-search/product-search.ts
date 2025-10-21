import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe';

@Component({
  selector: 'app-product-search',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './product-search.html',
  styleUrl: './product-search.css'
})
export class ProductSearch {
products = [
    { name: 'Laptop', price: 1200, category: 'Electronics' },
    { name: 'Wireless Mouse', price: 25, category: 'Accessories' },
    { name: 'Mechanical Keyboard', price: 75, category: 'Accessories' },
    { name: 'Monitor', price: 300, category: 'Electronics' },
    { name: 'Desk Chair', price: 150, category: 'Furniture' }
  ];
  searchText: string = '';
  userQuery: string = '';

  searchProduct() {
    this.searchText = this.userQuery;
  }
  
}
