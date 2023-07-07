import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShearedRoutingModule } from './sheared-routing.module';
import { HeaderComponent } from './header/header.component';
import { SectionHeaderComponent } from './section-header/section-header.component';
import { FooterComponent } from './footer/footer.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    HeaderComponent,
    SectionHeaderComponent,
    FooterComponent
  ],
  imports: [
    CommonModule,
    ShearedRoutingModule,
    FormsModule
  ],
  exports: [
    HeaderComponent,
    SectionHeaderComponent,
    FooterComponent
  ]
})
export class ShearedModule { }
