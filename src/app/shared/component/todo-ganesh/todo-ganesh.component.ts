import { Component, OnInit } from '@angular/core';
import { SnackbarService } from '../../service/snackbar.service';
import { Itodos } from '../../modules/Todos';

@Component({
  selector: 'app-todo-ganesh',
  templateUrl: './todo-ganesh.component.html',
  styleUrls: ['./todo-ganesh.component.scss']
})
export class TodoGaneshComponent implements OnInit {

   edittodoObj!: Itodos;

  constructor(
    private snackg:SnackbarService
  ) { }

  ngOnInit(): void {
  }


  todoArr:Itodos[]=[
    {
  todoItem: 'Angular Signals',
  isComplated: false,
  todoId: '128'
},
{
  todoItem: 'Bootstrap',
  isComplated: true,
  todoId: '129'
},
{
  todoItem: 'Tailwind CSS',
  isComplated: false,
  todoId: '130'
},
{
  todoItem: 'Express JS',
  isComplated: true,
  todoId: '131'
},
{
  todoItem: 'MongoDB',
  isComplated: false,
  todoId: '132'
},
{
  todoItem: 'Git & GitHub',
  isComplated: true,
  todoId: '133'
}

  ]


getEditId(todo:Itodos){
  this.edittodoObj=todo
  console.log(todo);
}
  

getUpadetTodo(gana:Itodos){
  let getIndex=this.todoArr.findIndex(n=>n.todoId === gana.todoId)
  this.todoArr[getIndex]=gana
  this.snackg.openSnackBar(`The TodoItem with Id ${gana.todoId} Updated Successfully!!`)
  
}


getNewTodo(std:Itodos){
this.todoArr.push(std)
console.log(std);
this.snackg.openSnackBar(`The New Todo With id ${std.todoId} Added successfully!!`)


}

getremoveId(id:Itodos){
  let getindex=this.todoArr.findIndex(n =>n.todoId === id.todoId)
  this.todoArr.splice(getindex,1)
  this.snackg.openSnackBar(`The TodoItem with Id ${id.todoId} Removed Successfully!!`)

}


}
