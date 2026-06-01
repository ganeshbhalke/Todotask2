import { Injectable } from "@angular/core";


Injectable({
    providedIn:'root'
})

export interface Itodos{
    todoItem:string
    isComplated:boolean;
    todoId:string;

}