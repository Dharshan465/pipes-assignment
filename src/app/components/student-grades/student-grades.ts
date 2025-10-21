import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Grade } from '../../pipes/grade-pipe';

@Component({
  selector: 'app-student-grades',
  imports: [CommonModule, FormsModule, Grade],
  templateUrl: './student-grades.html',
  styleUrl: './student-grades.css'
})
export class StudentGrades {
  students = [
    { name: 'Priya', marks: 85 },
    { name: 'Rohan', marks: 72 },
    { name: 'Sneha', marks: 48 },
    { name: 'Amit', marks: 35 },
    { name: 'Kiran', marks: 91 }
  ];

  gradeDisplayType: 'letters' | 'emojis' = 'letters';
}