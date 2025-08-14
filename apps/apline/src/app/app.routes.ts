import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Employee } from './pages/employee/employee';
import { Leave } from './pages/leave/leave';

export const appRoutes: Routes = [
{
    path:'',
    pathMatch: 'full',
    redirectTo: 'login'
},
{
    path: 'login',
    component:Login
},
{
    path: '',
    component: Layout,
    children:[
        {
            path:'dashboard',
            component: Dashboard
        },
        {
            path: 'employee',
            component:Employee
        },
        {
            path:'leaves',
            component:Leave
        }
    ]
}

];
