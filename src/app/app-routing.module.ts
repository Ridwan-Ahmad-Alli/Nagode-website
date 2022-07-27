import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { AffiliatesComponent } from './components/affiliates/affiliates.component';
import { BlogComponent } from './components/blog/blog.component';
import { BusinessModelComponent } from './components/business-model/business-model.component';
import { BusinessUnitsModelComponent } from './components/business-units-model/business-units-model.component';
import { CareersComponent } from './components/careers/careers.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { SuppliersComponent } from './components/suppliers/suppliers.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'affiliates', component: AffiliatesComponent},
  {path: 'products', component: ProductsComponent},
  {path: 'about', component: AboutComponent},
  {path: 'blog', component: BlogComponent},
  {path: 'business-units', component: BusinessUnitsModelComponent},
  {path: 'business-model', component: BusinessModelComponent},
  {path: 'careers', component: CareersComponent},
  {path: 'contact', component: ContactsComponent},
  {path: 'supliers', component: SuppliersComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
