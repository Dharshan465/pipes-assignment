import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appendUnit'
})
export class AppendUnitPipe implements PipeTransform {

  transform(value: number, unit: string): string {
    if (value === null || value === undefined || isNaN(value)) return 'N/A';
    switch (unit.toUpperCase()) {
      case 'C': return `${value.toFixed(2)} °C`;
      case 'F': return `${value.toFixed(2)} °F`;
      default: return `${value}`;
    }
  }
}
