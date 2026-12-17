import { IonicModule } from '@ionic/angular/lazy';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EpisodesPage } from './episodes.page';
import { EpisodesPageRoutingModule } from './episodes-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    EpisodesPageRoutingModule
  ],
  declarations: [EpisodesPage]
})
export class EpisodesPageModule {}
