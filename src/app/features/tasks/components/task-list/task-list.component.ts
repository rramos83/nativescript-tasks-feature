import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { TasksService, Task } from '../../../../core/services/tasks.service';
import { isAndroid } from '@nativescript/core';

@Component({
  selector: 'ns-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: [
    './task-list.component.css',
    './task-list.component.android.css',
    './task-list.component.ios.css',
  ],
})
export class TaskListComponent {
  tasks: Task[] = [];
  platformNote = '';

  constructor(private tasksSrv: TasksService, private nav: RouterExtensions) {
    this.tasks = this.tasksSrv.getAll();

    // Código que se ejecuta solo en Android
    if (isAndroid) {
      this.platformNote = 'Mostrando una nota especial porque estás en Android.';
    }
  }

  open(task: Task) {
    this.nav.navigate(['/tasks', task.id]);
  }
}
