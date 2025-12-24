import { Component, Input, OnInit, Output, PLATFORM_ID } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ChangeDetectionStrategy, inject, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DialogModel, newAdd } from '../dialog-model/dialog-model';
import { isPlatformBrowser } from '@angular/common';
import { json } from 'stream/consumers';

@Component({
  selector: 'app-listtable',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule],
  templateUrl: './listtable.html',
  styleUrl: './listtable.scss',
})
export class Listtable implements OnInit {
  @Input() head: string = 'Component';
  @Input() data: any = [];
  @Output() add = new EventEmitter<any>();
  readonly dialog = inject(MatDialog);
  private readonly _id = inject(PLATFORM_ID);
  dataList: newAdd[] = [];

  ngOnInit(): void {
    this.gettDataFromLocalStorage()
  }

  openDialog() {
    const dialogRef = this.dialog.open(DialogModel, {
      width: '400px',

    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== undefined) {
        this.dataList.push(result);
        if (this.head === 'Customer') {
          localStorage.setItem(this.head, JSON.stringify(this.dataList));
        } else if (this.head === 'Vendors') {
          localStorage.setItem(this.head, JSON.stringify(this.dataList));
        } else {
          localStorage.setItem(this.head, JSON.stringify(['', '', '']));
        }
        this.add.emit({ data: this.dataList });
      }
    });
  }
  gettDataFromLocalStorage() {
    if (isPlatformBrowser(this._id)) {
      const storedData = JSON.parse(localStorage.getItem(this.head) || '[]');
      if (storedData) {
        // this.dataList = JSON.parse(storedData);
      }

    }

  }
}



