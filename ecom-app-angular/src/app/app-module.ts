import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import {
  provideKeycloak,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  includeBearerTokenInterceptor,
} from 'keycloak-angular';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './ui/products/products';
import { Customers } from './ui/customers/customers';
import { Forbidden } from './ui/forbidden/forbidden';
import { Orders } from './ui/orders/orders';
import { OrderDetails } from './ui/order-details/order-details';

@NgModule({
  declarations: [App, Products, Customers, Forbidden, Orders, OrderDetails],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    provideHttpClient(withInterceptors([includeBearerTokenInterceptor])),

    provideKeycloak({
      config: {
        url: 'http://localhost:8080',
        realm: 'enset-realm',
        clientId: 'ecom-client-ang',
      },
      initOptions: {
        onLoad: 'login-required',
        checkLoginIframe: false,
      },
    }),

    {
      provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
      useValue: [
        {
          urlPattern: /^http:\/\/localhost:808[79]\/api\/.*/,
          bearerPrefix: 'Bearer',
        },
      ],
    },
  ],
  bootstrap: [App],
})
export class AppModule {}
