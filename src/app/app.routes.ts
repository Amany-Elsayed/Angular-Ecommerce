import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Contact } from './Components/contact/contact';
import { NotFound } from './Components/not-found/not-found';
import { ProductParent } from './Components/product-parent/product-parent';
import { ProductDetails } from './Components/product-details/product-details';
import { Obs } from './Components/obs/obs';
import { Categories } from './Components/categories/categories';
import { NewProduct } from './Components/new-product/new-product';
import { UserReactive } from './Components/User/user-reactive/user-reactive';
import { userGuardGuard } from './Components/Guards/user-guard-guard';

export const routes: Routes = [
    {path: "", component: Home, title: "Home Page"},
    {path: "home", component: Home, title: "Home Page"},
    {path: "about", component: About, title: "About Page"},
    {path: "contact", component: Contact, title: "Contact Page"},
    {path: "categories", component: Categories, title: "Categories Page"},
    {path: "admin/insertproduct", component: NewProduct, title: "Add Product Page", canActivate: [userGuardGuard]},
    {path: "admin/editproduct/:id", component: NewProduct, title: "Edit Product Page", canActivate: [userGuardGuard]},
    {path: "home", component: Home, title: "Home Page"},
    {path: "products", component: ProductParent, title: "Products Page", canActivate: [userGuardGuard]},
    {path: "obs", component: Obs, title: "observable demo"},
    {path: "userReactive", component: UserReactive, title: "login"},
    {path: "product/:id", component: ProductDetails, title: "Details Page"},
    {path: "**", component: NotFound, title: "not found"}
];
