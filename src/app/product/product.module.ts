import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { ShearedModule } from '../sheared/sheared.module';
import { ProductRoutingModule } from './product-routing.module';
import { ProductsComponent } from './products/products.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';




@NgModule({
  declarations: [
    ProductsComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    ShearedModule,
    ProductRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    
  ]
})
export class ProductModule { }
