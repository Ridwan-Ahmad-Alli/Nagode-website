import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CareersRoutingModule } from './careers-routing.module';
import { ShearedModule } from '../sheared/sheared.module';
import { CareersComponent } from './careers/careers.component';


@NgModule({
  declarations: [
    CareersComponent
  ],
  imports: [
    CommonModule,
    CareersRoutingModule,
    ShearedModule
  ]
})
export class CareersModule { }
