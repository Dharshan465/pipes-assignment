import { Injectable } from '@angular/core';
import { delay } from 'rxjs/internal/operators/delay';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class News {
  private newsList = [
    'Angular 18 released with better hydration!',
    'RxJS 8 introduces improved operators!',
    'TypeScript 5.6 brings stronger type inference!',
    'Angular signals are gaining popularity!'
  ];

  getNewsFeed(): Observable<string[]> {
  return of(this.newsList).pipe(delay(2000));
  }


}
