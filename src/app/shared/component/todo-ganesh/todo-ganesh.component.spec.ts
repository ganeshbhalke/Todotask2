import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoGaneshComponent } from './todo-ganesh.component';

describe('TodoGaneshComponent', () => {
  let component: TodoGaneshComponent;
  let fixture: ComponentFixture<TodoGaneshComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoGaneshComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoGaneshComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
