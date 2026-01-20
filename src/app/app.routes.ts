import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Customerlist } from './pages/customerlist/customerlist';

export const routes: Routes = [
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'customerlist',component:Customerlist}
];
