import { Component, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  filteredProducts: any[] = [];
  searchTerm = '';

  constructor(private service: ServiceService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getProducts().subscribe({
      next: (res) => {
        console.log('Products:', res);
        this.products = res.products || [];
        this.filteredProducts = this.products;
      },
      error: (err) => {
        console.error('Error fetching products', err);
      },
    });
  }

  searchProducts() {
    const term = this.searchTerm.trim();

    if (!term) {
      this.filteredProducts = this.products;
      return;
    }

    const priceValue = parseFloat(term);

    if (isNaN(priceValue)) {
      this.filteredProducts = [];
      return;
    }

    //  Match if price equals OR contains the search term
    this.filteredProducts = this.products.filter((product) => {
      return product.price.toString().includes(term);
    });
  }
}
