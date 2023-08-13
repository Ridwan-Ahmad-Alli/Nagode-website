import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverviewComponent } from './components/overview/overview.component';
import { VisionValuesComponent } from './components/vision-values/vision-values.component';
import { BusinessApproachComponent } from './components/business-approach/business-approach.component';
import { NationalFootprintComponent } from './components/national-footprint/national-footprint.component';
import { CertificatesComponent } from './components/certificates/certificates.component';
import { QualityAssuranceComponent } from './components/quality-assurance/quality-assurance.component';
import { RecognitionAwardsComponent } from './components/recognition-awards/recognition-awards.component';
import { CooperateSocialResponsibitiesComponent } from './components/cooperate-social-responsibities/cooperate-social-responsibities.component';
import { AfriglobalGroupComponent } from './components/afriglobal-group/afriglobal-group.component';
import { WhoWeAreComponent } from './who-we-are.component';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from '../app-routing.module';
import { OverviewHeaderComponent } from './components/overview-header/overview-header.component';
import { CoreValuesComponent } from './components/core-values/core-values.component';



@NgModule({
  declarations: [
    OverviewComponent,
    VisionValuesComponent,
    BusinessApproachComponent,
    NationalFootprintComponent,
    CertificatesComponent,
    QualityAssuranceComponent,
    RecognitionAwardsComponent,
    CooperateSocialResponsibitiesComponent,
    AfriglobalGroupComponent,
    WhoWeAreComponent,
    OverviewHeaderComponent,
    CoreValuesComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
   

  ]
})
export class WhoWeAreModule { }
