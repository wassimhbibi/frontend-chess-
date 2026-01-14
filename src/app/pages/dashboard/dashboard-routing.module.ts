import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Component Pages
import {GamechessComponent } from "./Game_Chess/game-chess.component";

const routes: Routes = [
  {
    path:"Gamechess",
    component: GamechessComponent
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class DashboardsRoutingModule { }
