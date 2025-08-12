import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TasksService, Task } from '../../../../core/services/tasks.service';

@Component({
  selector: 'ns-task-detail',
  templateUrl: './task-detail.component.html',
})
export class TaskDetailComponent {
  task?: Task;

  constructor(private route: ActivatedRoute, private tasksSrv: TasksService) {
    const id = Number(this.route.snapshot.params['id']);
    this.task = this.tasksSrv.getById(id);
  }
}
