
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Products } from './ui/products/products';
import { Customers } from './ui/customers/customers';
import { Forbidden } from './ui/forbidden/forbidden';
import { canActivateAuthRole } from './guards/auth-guard';
import {Orders} from './ui/orders/orders';
import {OrderDetails} from './ui/order-details/order-details';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'forbidden',
    component: Forbidden
  },
  {
    path: 'products',
    component: Products,
    canActivate: [canActivateAuthRole],
    data: { role: 'ADMIN' }
  },
  {
    path: 'customers',
    component: Customers,
    canActivate: [canActivateAuthRole],
    data: { role: 'USER' }
  },
  {
    path: 'orders',
    component: Orders,
    canActivate: [canActivateAuthRole],
    data: { role: 'USER' }
  },
  {
    path: 'order-details/:id',
    component: OrderDetails,
    canActivate: [canActivateAuthRole],
    data: { role: 'USER' }
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
