import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeList } from "./components/employee-list/employee-list";
import { ProductSearch } from "./components/product-search/product-search";
import { TaskStatus } from './components/task-status/task-status';
import { TemperatureConvertor } from './components/temperature-convertor/temperature-convertor';
import { StudentGrades } from "./components/student-grades/student-grades";
import { NewsFeed } from "./components/news-feed/news-feed";
import { PipeDashboard } from "./components/pipe-dashboard/pipe-dashboard";
import { PriceConvertor } from "./components/price-convertor/price-convertor";
import { Grade } from './pipes/grade-pipe';
import { AppendUnitPipe } from './pipes/append-unit-pipe';
import { ConvertCurrencyPipe } from './pipes/convert-currency-pipe';
import { TemperatureConvertPipe } from './pipes/temperature-convert-pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeList, ProductSearch, TaskStatus, TemperatureConvertor, StudentGrades, NewsFeed, PipeDashboard, PriceConvertor, Grade, AppendUnitPipe, ConvertCurrencyPipe, TemperatureConvertPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipes-assignment');
}
