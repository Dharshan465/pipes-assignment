import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'convertCurrency'
})
export class ConvertCurrencyPipe implements PipeTransform {

 transform(value: number, conversionRate: number): number {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return 0;
    }
    if (conversionRate === null || conversionRate === undefined || Number.isNaN(conversionRate) || conversionRate === 0) {
      return value; // Return original if rate is invalid
    }
    return value * conversionRate;
  }

}
