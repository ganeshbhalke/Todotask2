import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {

  constructor(
    private _matRef: MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) public gana: string
  ) { }

  ngOnInit(): void {
  }

  onNo(): void {
    this._matRef.close(false);
  }

  onYes(): void {
    this._matRef.close(true);
  }

}
