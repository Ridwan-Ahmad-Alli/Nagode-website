import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { AffiliatesComponent } from './components/affiliates/affiliates.component';
import { BlogComponent } from './components/blog/blog.component';
import { BusinessUnitsModelComponent } from './components/business-units-model/business-units-model.component';
import { CareersComponent } from './components/careers/careers.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'affiliates', component: AffiliatesComponent},
  {path: 'products', component: ProductsComponent},
  {path: 'about', component: AboutComponent},
  {path: 'blog', component: BlogComponent},
  {path: 'business-model', component: BusinessUnitsModelComponent},
  {path: 'careers', component: CareersComponent},
  {path: 'contact', component: ContactsComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
