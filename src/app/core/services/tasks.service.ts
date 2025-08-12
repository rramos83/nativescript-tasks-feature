import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private data: Task[] = [
    { id: 1, title: 'Comprar víveres', description: 'Leche, pan, café' },
    { id: 2, title: 'Estudiar NativeScript', description: 'Routing y Drawer' },
    { id: 3, title: 'Hacer práctica CCC301', description: 'Feature tasks' },
  ];

  getAll(): Task[] { return this.data; }
  getById(id: number): Task | undefined {
    return this.data.find(t => t.id === id);
  }
}
