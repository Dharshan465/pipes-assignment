import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade'
})
export class Grade implements PipeTransform { // Class name changed to Grade
  transform(marks: number, type: 'letters' | 'emojis' = 'letters'): string {
    let grade: string;

    if (marks >= 80) {
      grade = (type === 'emojis') ? '🥳' : 'A';
    } else if (marks >= 60) {
      grade = (type === 'emojis') ? '😊' : 'B';
    } else if (marks >= 40) {
      grade = (type === 'emojis') ? '😐' : 'C';
    } else {
      grade = (type === 'emojis') ? '😢' : 'Fail';
    }
    return grade;
  }
}
