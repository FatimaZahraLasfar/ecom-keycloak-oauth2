import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
  standalone: false
})
export class OrderDetails implements OnInit {

  orderId!: string;
  orderDetails: any = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.orderId = this.route.snapshot.params['id'];

    this.http.get<any>(
      `http://localhost:8089/api/orders/${this.orderId}`
    ).subscribe({
      next: (order) => {
        console.log('API response:', order);
        this.orderDetails = order;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading order:', err);
      }
    });
  }

  protected getTotal(orderDetails: any) {
    let total: number = 0;
    orderDetails.productItems.forEach((pi: any) => {
      total += pi.price * pi.quantity;
    });
    return total
  }
}
