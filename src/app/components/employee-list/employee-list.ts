import { CommonModule } from '@angular/common';
import { Component  } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  imports: [ FormsModule, CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {
name:string="Dharshan";
joinDate:Date=new Date();
salary:number=46667.66667;
department:string="Information Technology";
selectedCurrency:string="INR";
}
