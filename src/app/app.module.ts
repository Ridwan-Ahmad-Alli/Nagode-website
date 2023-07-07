import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { AffiliatesComponent } from './components/affiliates/affiliates.component';
import { CareersComponent } from './components/careers/careers.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { SuppliersComponent } from './components/suppliers/suppliers.component';
import { WhoWeAreModule } from './who-we-are/who-we-are.module';
import { HttpClientModule } from '@angular/common/http';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { FormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ShearedModule } from './sheared/sheared.module';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductsComponent,
    AffiliatesComponent,
    CareersComponent,
    ContactsComponent,
    SuppliersComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    WhoWeAreModule,
    HttpClientModule,
    InfiniteScrollModule ,
    FormsModule,
    Ng2SearchPipeModule,
    FontAwesomeModule,
    BrowserAnimationsModule,
    ShearedModule
    
  ],
  exports: [

  ],
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap: [AppComponent,]
})
export class AppModule { }
