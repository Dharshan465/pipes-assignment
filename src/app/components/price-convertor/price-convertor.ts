import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConvertCurrencyPipe } from '../../pipes/convert-currency-pipe';

@Component({
  selector: 'app-price-convertor',
  imports: [CommonModule, ConvertCurrencyPipe, FormsModule],
  templateUrl: './price-convertor.html',
  styleUrl: './price-convertor.css'
})
export class PriceConvertor {
 product = {
    name: 'Smartwatch',
    basePrice: 15000 // Price in original currency (e.g., INR)
  };

  conversionRates = {
    'INR': { rate: 1, symbol: '₹' },
    'USD': { rate: 0.83, symbol: '$' },
    'EUR': { rate: 0.76, symbol: '€' }
  };

  selectedTargetCurrency: 'INR' | 'USD' | 'EUR' = 'USD';
}
