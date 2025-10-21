import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'status'
})
export class Status implements PipeTransform { // Class name changed to Status
  transform(statusCode: number): string {
    switch (statusCode) {
      case 0: return 'Pending';
      case 1: return 'In Progress';
      case 2: return 'Completed';
      default: return 'Unknown';
    }
  }
}
