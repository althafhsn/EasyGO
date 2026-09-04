import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Product } from './components/product/product';
import { NotFound } from './components/not-found/not-found';
import { User } from './components/user/user';

export const routes: Routes = [
    {
        path: "home",
        component: Home
    },
     {
        path: "user",
        component: User,
    },
    {
        path: 'products',
        component: Product,
        children: [
            {
                path: '',
                loadComponent: () => import("./components/product-list/product-list")
                    .then(m => m.ProductList)
            },
            {
                path: 'new',
                loadComponent: () => import("./components/product-form/product-form")
                    .then(m => m.ProductForm)
            },
            {
                path: ':id',
                loadComponent: () => import("./components/product-detail/product-detail")
                    .then(m => m.ProductDetail)
            },
            {
                path: ':id/edit',
                loadComponent: () => import("./components/product-form/product-form")
                    .then(m => m.ProductForm)
            }
        ]
    },
    {
        path:'**',
        redirectTo:'home',
        pathMatch:"full"
    },
];
