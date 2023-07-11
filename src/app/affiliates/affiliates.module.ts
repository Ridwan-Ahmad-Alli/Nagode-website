import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AffiliatesRoutingModule } from './affiliates-routing.module';
import { ShearedModule } from '../sheared/sheared.module';
import { AffiliatesComponent } from './affiliates/affiliates.component';


@NgModule({
  declarations: [
    AffiliatesComponent
  ],
  imports: [
    CommonModule,
    AffiliatesRoutingModule,
    ShearedModule
  ]
})
export class AffiliatesModule { }
