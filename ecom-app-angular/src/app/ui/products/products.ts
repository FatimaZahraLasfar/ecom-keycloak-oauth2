import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <-- Import
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {} // <-- Inject

  ngOnInit() {
    this.http.get<any[]>("http://localhost:8087/api/products").subscribe({
      next: (data) => {
        this.products = data;
        this.cdr.detectChanges(); // <-- Force UI to update immediately
      },
      error: (err) => console.error(err)
    });
  }
}
