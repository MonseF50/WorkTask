import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Listtable } from "../../app/sharedcomponets/listtable/listtable";
import { newAdd } from '../../app/sharedcomponets/dialog-model/dialog-model';
import { RouterLink } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-customers',
  imports: [Listtable, RouterLink],
  templateUrl: './customers.html',
  styleUrl: './customers.scss',
})
export class Customers implements OnInit {
  private readonly _id = inject(PLATFORM_ID);
  customersList: newAdd[] = [];
  customerIndex: any
  addCustomer(data: any) {
    if (data) {
      alert('Customer Added Successfully');
      this.customersList = data.data
    }
  }
  ngOnInit(): void {
    if (isPlatformBrowser(this._id)) {
      this.customersList = JSON.parse(localStorage.getItem('Customer') || '[]');
    }
    if (this.customersList.length == 0) {
      this.customersList = []
    }
    // this.customersList = [localStorage.getItem('Customers') ? JSON.parse(localStorage.getItem('Customers') || '[]') : []]
  }
  getCustomerIndex(index: number) {
    this.customerIndex = index
  }
  confirmDelete(): void {
    console.log(this.customerIndex)
    this.customersList.splice(this.customerIndex, 1)
    localStorage.setItem("Vendors", JSON.stringify(this.customersList))
  }
}
