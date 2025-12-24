import { Component, ElementRef, inject, PLATFORM_ID, ViewChild, viewChild, model } from '@angular/core';
import { Listtable } from '../../app/sharedcomponets/listtable/listtable';
import { isPlatformBrowser } from '@angular/common';
import { newAdd } from '../../app/sharedcomponets/dialog-model/dialog-model';
import { MatButtonModule } from '@angular/material/button';

import bootstrap from '../../main.server';
@Component({
  selector: 'app-vendors',
  imports: [Listtable, MatButtonModule],
  templateUrl: './vendors.html',
  styleUrl: './vendors.scss',
})
export class Vendors {
  @ViewChild('deleteDialog') deleteDailog!: ElementRef<any>
  private readonly _id = inject(PLATFORM_ID);
  vendorsList: newAdd[] = [];
  vendorIndex: any;
  addVendor(data: any) {
    if (data) {
      alert('Vendors Added Successfully');
      this.vendorsList = data.data
    }
  }
  ngOnInit(): void {
    if (isPlatformBrowser(this._id)) {
      this.vendorsList = JSON.parse(localStorage.getItem('Vendors') || '[]');
      if (this.vendorsList.length == 0) {
        this.vendorsList = []
      }
    }
    // this.vendorsList = [localStorage.getItem('Customers') ? JSON.parse(localStorage.getItem('Customers') || '[]') : []]
  }
  getVendorIndex(index: number) {
    this.vendorIndex = index
  }
  confirmDelete(): void {
    console.log(this.vendorIndex)
    this.vendorsList.splice(this.vendorIndex, 1)
    localStorage.setItem("Vendors", JSON.stringify(this.vendorsList))
  }
}
