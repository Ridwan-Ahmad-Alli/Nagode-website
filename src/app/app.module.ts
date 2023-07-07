import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ProductsComponent } from './components/products/products.component';
import { BusinessUnitsModelComponent } from './components/business-units-model/business-units-model.component';
import { AffiliatesComponent } from './components/affiliates/affiliates.component';
import { CareersComponent } from './components/careers/careers.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { BlogComponent } from './components/blog/blog.component';
import { BusinessModelComponent } from './components/business-model/business-model.component';
import { SuppliersComponent } from './components/suppliers/suppliers.component';
import { WhoWeAreModule } from './who-we-are/who-we-are.module';
import { SectionHeaderComponent } from './components/section-header/section-header.component';
import { PostDetailComponent } from './components/post-detail/post-detail.component';
import { HttpClientModule } from '@angular/common/http';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { FormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { BlogDetailComponent } from './components/blog-detail/blog-detail.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    ProductsComponent,
    BusinessUnitsModelComponent,
    AffiliatesComponent,
    CareersComponent,
    ContactsComponent,
    BlogComponent,
    BusinessModelComponent,
    SuppliersComponent,
    SectionHeaderComponent,
    PostDetailComponent,
    BlogDetailComponent,
    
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
    BrowserAnimationsModule
    
  ],
  exports: [
    HeaderComponent,
  ],
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap: [AppComponent,]
})
export class AppModule { }
