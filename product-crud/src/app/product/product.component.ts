import { Component, OnInit } from '@angular/core';
import { ProductService } from './service';
import { Product } from './product.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html'
})
export class ProductComponent implements OnInit {

  products: Product[] = [];
  product: Product = new Product();

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts() {
    this.service.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  saveProduct() {
    this.service.addProduct(this.product).subscribe(() => {
      this.getAllProducts();
      this.product = new Product();
    });
  }

  deleteProduct(id: number) {
    this.service.deleteProduct(id).subscribe(() => {
      this.getAllProducts();
    });
  }

  editProduct(p: Product) {
    this.product = { ...p };
  }

  updateProduct() {
    if (this.product.id != undefined) {
      this.service.updateProduct(this.product.id, this.product).subscribe(() => {
        this.getAllProducts();
        this.product = new Product();
      });
    }
  }
}
