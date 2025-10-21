import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Status } from '../../pipes/status-pipe';

@Component({
  selector: 'app-task-status',
  imports: [CommonModule,Status],
  templateUrl: './task-status.html',
  styleUrl: './task-status.css'
})
export class TaskStatus {
  tasks=[
    {title : 'Task 1', status: 0},
    {title : 'Task 2', status: 1},
    {title : 'Task 3', status: 2},
    {title : 'Task 4', status: 3}
  ]

}
