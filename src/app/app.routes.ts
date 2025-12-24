import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Customers } from '../components/customers/customers';
import { Vendors } from '../components/vendors/vendors';
import { HomeComponent } from '../components/home-component/home-component';

export const routes: Routes = [
    {
        path: '', component: HomeComponent, children: [
            { path: 'customers', loadComponent: () => import('../components/customers/customers').then(m => m.Customers) },
            { path: 'vendors', loadComponent: () => import('../components/vendors/vendors').then(m => m.Vendors) },
        ]
    },

];
