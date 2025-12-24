import { ChangeDetectionStrategy, Component, Inject, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

export interface newAdd {
  eName: string;
  aName: string;
  sallery?: number
}
@Component({
  selector: 'app-dialog-model',
  imports: [FormsModule, MatButtonModule, MatDialogModule, MatFormField, MatLabel, MatFormFieldModule, MatInputModule],
  templateUrl: './dialog-model.html',
  styleUrl: './dialog-model.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DialogModel {
  closeDialgo: boolean = false

  @Input() title: string = 'Dialog Title';
  // outerData: newAdd = inject(MAT_DIALOG_DATA);
  data: newAdd = {
    eName: '',
    aName: '',
    sallery: 0
  }
  constructor(
    private dialogRef: MatDialogRef<DialogModel>,
  ) { }

  add() {
    if (this.data.eName !== '' && this.data.aName !== '' && this.data.sallery !== 0) {
      // this.closeDialgo = true;
      this.dialogRef.close(this.data);
    } else {

      console.log('empty')
    }
  }
}
