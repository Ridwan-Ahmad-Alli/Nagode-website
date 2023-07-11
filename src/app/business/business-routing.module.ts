import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BusinessUnitsModelComponent } from './business-units-model/business-units-model.component';
import { BusinessModelComponent } from './business-model/business-model.component';


const routes: Routes = [
  {path:'business-units', component: BusinessUnitsModelComponent},
  {path: 'business-model', component: BusinessModelComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BusinessRoutingModule { }
