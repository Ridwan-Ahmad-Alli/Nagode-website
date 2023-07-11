import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { CareersComponent } from './components/careers/careers.component';
// import { ContactsComponent } from './components/contacts/contacts.component';
// import { SuppliersComponent } from './components/suppliers/suppliers.component';
import { AfriglobalGroupComponent } from './who-we-are/components/afriglobal-group/afriglobal-group.component';
import { BusinessApproachComponent } from './who-we-are/components/business-approach/business-approach.component';
import { CertificatesComponent } from './who-we-are/components/certificates/certificates.component';
import { CooperateSocialResponsibitiesComponent } from './who-we-are/components/cooperate-social-responsibities/cooperate-social-responsibities.component';
import { NationalFootprintComponent } from './who-we-are/components/national-footprint/national-footprint.component';
import { OverviewComponent } from './who-we-are/components/overview/overview.component';
import { QualityAssuranceComponent } from './who-we-are/components/quality-assurance/quality-assurance.component';
import { RecognitionAwardsComponent } from './who-we-are/components/recognition-awards/recognition-awards.component';
import { VisionValuesComponent } from './who-we-are/components/vision-values/vision-values.component';
import { WhoWeAreComponent } from './who-we-are/who-we-are.component';

const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch: 'full'},
  {path: '', loadChildren: () => import('./home/home.module').then(m =>m.HomeModule)},
  {path: '', loadChildren: () => import('./affiliates/affiliates.module').then(m =>m.AffiliatesModule)},
  {path: '', loadChildren: () => import('./suppliers/suppliers.module').then(m =>m.SuppliersModule)},
  {path: '', loadChildren: () => import('./product/product.module').then(m =>m.ProductModule)},
  {path: '', loadChildren: () => import('./blog/blog.module').then(m =>m.BlogModule)},
  {path: '', loadChildren: () => import('./careers/careers.module').then(m =>m.CareersModule)},
  {path: '', loadChildren: () => import('./contacts/contacts.module').then(m =>m.ContactsModule)},
  {path: '', loadChildren: () => import('./business/business.module').then(m =>m.BusinessModule)},
  // {path: 'careers', component: CareersComponent},
  // {path: 'contact', component: ContactsComponent},
  // {path: 'supliers', component: SuppliersComponent},
  {path: 'who-we-are', component: WhoWeAreComponent, children: [
    {path: 'overview', component: OverviewComponent},
    {path: 'afriglobal-group', component: AfriglobalGroupComponent},
    {path: 'business-approach', component: BusinessApproachComponent},
    {path: 'certificates', component: CertificatesComponent},
    {path: 'cooperate-social-responsibilities', component: CooperateSocialResponsibitiesComponent},
    {path: 'national-footprint', component: NationalFootprintComponent},
    {path: 'recognition-awards', component: RecognitionAwardsComponent},
    {path: 'vision-values', component: VisionValuesComponent},
    {path: 'quality-assurance', component: QualityAssuranceComponent}
  ]}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
