import { Component, OnInit } from '@angular/core';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Advanced To-Do App';
  tasks: Task[] = [];

  searchQuery: string = '';
  selectedCategory: string = 'All';

  editingTaskId: number | null = null;
  editingTaskText: string = '';

  ngOnInit() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    } else {
      this.tasks = [
        { id: 1, text: 'Learn Angular', completed: false, category: 'Work', priority: 'High' },
        { id: 2, text: 'Build a To-Do App', completed: true, category: 'Personal', priority: 'Medium' }
      ];
      this.saveTasks();
    }
  }

  addTask(text: string, category: string, priority: string) {
    if (text.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        category: category || 'General',
        priority: (priority as 'Low' | 'Medium' | 'High') || 'Medium'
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
  }

  saveEdit() {
    if (this.editingTaskId !== null) {
      const task = this.tasks.find(t => t.id === this.editingTaskId);
      if (task && this.editingTaskText.trim()) {
        task.text = this.editingTaskText.trim();
        this.saveTasks();
      }
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editingTaskText = '';
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {
      const matchesSearch = task.text.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || task.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }
}
