import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temperatureConvert'
})
export class TemperatureConvertPipe implements PipeTransform {

 transform(value: number, targetUnit: string): number {
    if (value === null || value === undefined || isNaN(value)) return 0;

    switch (targetUnit.toLowerCase()) {
      case 'c': return (value - 32) * 5 / 9; // Fahrenheit to Celsius
      case 'f': return (value * 9 / 5) + 32; // Celsius to Fahrenheit
      default: return value; // Return original if unit is unknown
    }
  }

}
