import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SuppliersRoutingModule } from './suppliers-routing.module';
import { SuppliersComponent } from './suppliers/suppliers.component';
import { ShearedModule } from '../sheared/sheared.module';


@NgModule({
  declarations: [
    SuppliersComponent
  ],
  imports: [
    CommonModule,
    SuppliersRoutingModule,
    ShearedModule
  ]
})
export class SuppliersModule { }
