import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'students',
        pathMatch: 'full'
    },
    {
        path: 'students',
        loadChildren: () =>
            import('./features/student/students-routing-module').then(m => m.StudentsRoutingModule)
    },
    {
        path: '**',
        redirectTo: 'students'
    }
];
