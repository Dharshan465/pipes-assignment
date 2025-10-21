import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppendUnitPipe } from '../../pipes/append-unit-pipe';
import { TemperatureConvertPipe } from '../../pipes/temperature-convert-pipe';
import { FilterPipe } from '../../pipes/filter-pipe';
import { Grade } from '../../pipes/grade-pipe';
import { ConvertCurrencyPipe } from '../../pipes/convert-currency-pipe';
import { News } from '../../services/news';
import { Status } from '../../pipes/status-pipe';

@Component({
  selector: 'app-pipe-dashboard',
  imports: [CommonModule, FormsModule, FilterPipe, ConvertCurrencyPipe, Grade, TemperatureConvertPipe, AppendUnitPipe, Status, CurrencyPipe,],
  templateUrl: './pipe-dashboard.html',
  styleUrls: ['./pipe-dashboard.css']
})
export class PipeDashboard implements OnInit {
  // Data for Employee section
  employee = {
    name: 'Dharshan',
    joinDate: new Date(2023, 5, 1),
    salary: 95000,
    department: 'Marketing'
  };
  employeeCurrency: 'INR' | 'USD' | 'EUR' = 'USD'; // Default for dashboard employee

  // Data for Products section
  products = [
    { name: 'Tablet', basePrice: 45000, category: 'Electronics' },
    { name: 'Earbuds', basePrice: 5000, category: 'Audio' }
  ];
  productSearchTerm: string = '';
  productTargetCurrency: 'INR' | 'USD' | 'EUR' = 'EUR';
  conversionRates = { // Assuming 1 INR as base
    'INR': { rate: 1, symbol: '₹' },
    'USD': { rate: 0.012, symbol: '$' },
    'EUR': { rate: 0.011, symbol: '€' }
  };

  // Data for Tasks section
  tasks = [
    { title: 'Prepare Q3 Report', status: 1 }, // In Progress
    { title: 'Client Meeting', status: 0 },    // Pending
    { title: 'Team Building Event', status: 2 } // Completed
  ];

  // Data for News Feed
  newsFeed$!: Observable<string[]>;

  constructor(private newsService: News) {}

  ngOnInit(): void {
    this.newsFeed$ = this.newsService.getNewsFeed();
  }
}
