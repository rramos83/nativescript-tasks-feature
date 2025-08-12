import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { TasksRoutingModule } from './tasks-routing.module';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskDetailComponent } from './components/task-detail/task-detail.component';

@NgModule({
  imports: [NativeScriptCommonModule, TasksRoutingModule],
  declarations: [TaskListComponent, TaskDetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TasksModule {}
