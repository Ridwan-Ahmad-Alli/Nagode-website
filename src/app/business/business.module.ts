import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BusinessRoutingModule } from './business-routing.module';
import { BusinessModelComponent } from './business-model/business-model.component';
import { BusinessUnitsModelComponent } from './business-units-model/business-units-model.component';
import { ShearedModule } from '../sheared/sheared.module';


@NgModule({
  declarations: [
    BusinessModelComponent,
    BusinessUnitsModelComponent
  ],
  imports: [
    CommonModule,
    BusinessRoutingModule,
    ShearedModule
  ]
})
export class BusinessModule { }
