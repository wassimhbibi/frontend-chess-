import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { GamechessComponent } from './dashboard/Game_Chess/game-chess.component';


const routes: Routes = [
  {
    path: "",
    component: GamechessComponent
  },
  {
    path: '', loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
  },

  {
    path: 'vendor', loadChildren: () => import('./vendor/vendor.module').then(m => m.VendorModule)
  },

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PagesRoutingModule { }
