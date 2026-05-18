import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'To-Do App';
  tasks: string[] = ['Learn Angular', 'Build a To-Do App', 'Submit Changes'];

  addTask(newTask: string) {
    if (newTask.trim()) {
      this.tasks.push(newTask.trim());
    }
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
