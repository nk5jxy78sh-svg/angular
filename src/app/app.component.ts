import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-20px)' }),
          stagger('100ms', animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })))
        ], { optional: true }),
        query(':leave', [
          animate('300ms ease-in', style({ opacity: 0, transform: 'translateX(50px)' }))
        ], { optional: true })
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  title = 'Pro Tasks Manager';
  tasks: Task[] = [];

  searchQuery: string = '';
  selectedCategory: string = 'All';

  editingTaskId: number | null = null;
  editingTaskText: string = '';
  editingTaskDueDate: string = '';

  isDarkTheme: boolean = false;

  ngOnInit() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    } else {
      this.tasks = [
        { id: 1, text: 'Master Angular Fundamentals', completed: false, category: 'Work', priority: 'High', dueDate: new Date().toISOString().split('T')[0] },
        { id: 2, text: 'Review Task Manager Features', completed: true, category: 'Personal', priority: 'Medium' }
      ];
      this.saveTasks();
    }

    const savedTheme = localStorage.getItem('theme');
    this.isDarkTheme = savedTheme === 'dark';
    this.applyTheme();
  }

  addTask(text: string, category: string, priority: string, dueDate: string) {
    if (text.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        category: category || 'General',
        priority: (priority as 'Low' | 'Medium' | 'High') || 'Medium',
        dueDate: dueDate || undefined
      };
      this.tasks.push(newTask);
      this.saveTasks();
    }
  }

  removeTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();
  }

  toggleComplete(task: Task) {
    task.completed = !task.completed;
    this.saveTasks();
  }

  startEdit(task: Task) {
    this.editingTaskId = task.id;
    this.editingTaskText = task.text;
    this.editingTaskDueDate = task.dueDate || '';
  }

  saveEdit() {
    if (this.editingTaskId !== null) {
      const task = this.tasks.find(t => t.id === this.editingTaskId);
      if (task && this.editingTaskText.trim()) {
        task.text = this.editingTaskText.trim();
        task.dueDate = this.editingTaskDueDate || undefined;
        this.saveTasks();
      }
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editingTaskText = '';
    this.editingTaskDueDate = '';
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
    this.applyTheme();
  }

  applyTheme() {
    if (this.isDarkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {
      const matchesSearch = task.text.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || task.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  // Dashboard statistics
  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasksCount(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  get completionPercentage(): number {
    if (this.totalTasks === 0) return 0;
    return Math.round((this.completedTasksCount / this.totalTasks) * 100);
  }
}
