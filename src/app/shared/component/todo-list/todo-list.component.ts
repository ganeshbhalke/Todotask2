import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodos } from '../../modules/Todos';
import { MatDialogConfig, MatDialog } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  
  @Input()getTodos!:Itodos[]
  @Output()emitremoveId:EventEmitter<Itodos> =new EventEmitter<Itodos>()
  @Output()emitEditId:EventEmitter<Itodos> =new EventEmitter<Itodos>()
  constructor(
    private GetConfirm:MatDialog
  ) { }

  ngOnInit(): void {
  }


onEdit(std:Itodos){
  console.log(std);
  
  this.emitEditId.emit(std)
}

//   onRemove(std:Itodos){
// this.emitremoveId.emit(std)

//   }




onRemove(std: Itodos) {

  let matConfig = new MatDialogConfig();

  matConfig.width = '350px';
  matConfig.disableClose = true;

  matConfig.data = `Are you sure, you want to remove todo with id ${std.todoId}`;

  let matRef = this.GetConfirm.open(GetConfirmComponent, matConfig);

  matRef.afterClosed().subscribe((res) => {
    if (res) {
      this.emitremoveId.emit(std);
    }
  });

}


  }

