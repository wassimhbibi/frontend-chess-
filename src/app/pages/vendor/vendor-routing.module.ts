import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Component Pages
import { ListenligneplayesComponent } from "./List-en-ligne-playes/list-enligne-playes.component";

const routes: Routes = [
  {
    path: "List_enligne_playes",
    component: ListenligneplayesComponent
  },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class VendorRoutingModule { }
