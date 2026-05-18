import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent, Task } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        FormsModule,
        BrowserAnimationsModule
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

  it('should calculate statistics correctly', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.tasks = [
      { id: 1, text: 'T1', completed: true, category: 'G', priority: 'Medium' },
      { id: 2, text: 'T2', completed: false, category: 'G', priority: 'Medium' }
    ];
    expect(app.totalTasks).toBe(2);
    expect(app.completedTasksCount).toBe(1);
    expect(app.completionPercentage).toBe(50);
  });

  it('should toggle theme', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const initialTheme = app.isDarkTheme;
    app.toggleTheme();
    expect(app.isDarkTheme).toBe(!initialTheme);
  });

  it('should add task with due date', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.addTask('Task with date', 'Work', 'High', '2026-12-31');
    const task = app.tasks.find(t => t.text === 'Task with date');
    expect(task?.dueDate).toBe('2026-12-31');
  });
});
