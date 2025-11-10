/*import { Routes } from '@angular/router';

export const routes: Routes = [];*/


import { Routes } from '@angular/router';
import { RoomInventoryComponent } from './components/room-inventory/room-inventory.component';

export const routes: Routes = [
  { path: '', component: RoomInventoryComponent },
  { path: '**', redirectTo: '' }
];

