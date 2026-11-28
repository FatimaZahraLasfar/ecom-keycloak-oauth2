import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Products} from './ui/products/products';
import {Customers} from './ui/customers/customers';
import {canActivateAuthRole} from './guards/auth-guard';

export const routes: Routes = [
  {path : "products", component: Products, canActivate: [canActivateAuthRole] ,data: { role: 'ADMIN' }
  },
  {path : "customers", component: Customers, canActivate: [canActivateAuthRole], data: {role: 'USER'}}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
