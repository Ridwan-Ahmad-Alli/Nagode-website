import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WhoWeAreModule } from './who-we-are/who-we-are.module';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ShearedModule } from './sheared/sheared.module';
import { ToastrModule } from 'ngx-toastr';
import { MaterialModule } from './material/material.module';
import { ProductModule } from './product/product.module';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    WhoWeAreModule,
    HttpClientModule,
    FormsModule,
    BrowserAnimationsModule,
    ShearedModule,
    ToastrModule,
    MaterialModule
    
  ],
  exports: [
  ],
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap: [AppComponent,]
})
export class AppModule { }
