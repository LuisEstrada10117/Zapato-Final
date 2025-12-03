import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShoesComponent } from './pages/shoes/shoes.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BrandsComponent } from './pages/brands/brands.component';

export const routes: Routes = [
    {path: '', component:HomeComponent},
    {path: 'shoes', component:ShoesComponent},
    {path: 'contact', component:ContactComponent},
    {path: 'brands', component: BrandsComponent}
];

