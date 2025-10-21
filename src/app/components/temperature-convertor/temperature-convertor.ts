import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TemperatureConvertPipe } from '../../pipes/temperature-convert-pipe';
import { AppendUnitPipe } from '../../pipes/append-unit-pipe';

@Component({
  selector: 'app-temperature-convertor',
  imports: [CommonModule, FormsModule, TemperatureConvertPipe, AppendUnitPipe],
  templateUrl: './temperature-convertor.html',
  styleUrl: './temperature-convertor.css'
})
export class TemperatureConvertor {
  temperatureC: number = 30; // Base temperature in Celsius
  convertTo: 'C' | 'F' = 'F'; // Target unit for conversion
}
