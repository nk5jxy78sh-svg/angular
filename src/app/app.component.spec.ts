import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent, Task } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        FormsModule
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should add a task with metadata', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.addTask('New Task', 'Work', 'High');
    const task = app.tasks.find(t => t.text === 'New Task');
    expect(task).toBeTruthy();
    expect(task?.category).toBe('Work');
    expect(task?.priority).toBe('High');
  });

  it('should filter tasks by search query', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.tasks = [
      { id: 1, text: 'Apple', completed: false, category: 'General', priority: 'Medium' },
      { id: 2, text: 'Banana', completed: false, category: 'General', priority: 'Medium' }
    ];
    app.searchQuery = 'Apple';
    expect(app.filteredTasks.length).toBe(1);
    expect(app.filteredTasks[0].text).toBe('Apple');
  });

  it('should filter tasks by category', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.tasks = [
      { id: 1, text: 'Task 1', completed: false, category: 'Work', priority: 'Medium' },
      { id: 2, text: 'Task 2', completed: false, category: 'Personal', priority: 'Medium' }
    ];
    app.selectedCategory = 'Work';
    expect(app.filteredTasks.length).toBe(1);
    expect(app.filteredTasks[0].category).toBe('Work');
  });

  it('should edit a task', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const task: Task = { id: 1, text: 'Old Text', completed: false, category: 'Work', priority: 'Medium' };
    app.tasks = [task];
    app.startEdit(task);
    app.editingTaskText = 'New Text';
    app.saveEdit();
    expect(app.tasks[0].text).toBe('New Text');
  });
});
