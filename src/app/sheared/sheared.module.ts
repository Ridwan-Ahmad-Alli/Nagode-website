import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShearedRoutingModule } from './sheared-routing.module';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './header/header.component';
import { SectionHeaderComponent } from './section-header/section-header.component';
import { FooterComponent } from './footer/footer.component';
import { SliderComponent } from './slider/slider.component';


@NgModule({
  declarations: [
    HeaderComponent,
    SectionHeaderComponent,
    FooterComponent,
    SliderComponent
  ],
  imports: [
    CommonModule,
    ShearedRoutingModule,
    FormsModule
  ],
  exports: [
    HeaderComponent,
    SectionHeaderComponent,
    FooterComponent,
    SliderComponent
  ]
})
export class ShearedModule { }
