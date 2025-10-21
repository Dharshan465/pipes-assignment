import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { News } from '../../services/news';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news-feed',
  imports: [CommonModule],
  templateUrl: './news-feed.html',
  styleUrl: './news-feed.css'
})
export class NewsFeed implements OnInit { // Class name changed to NewsFeed
  newsFeed$!: Observable<string[]>;

  constructor(private newsService: News) {}

  ngOnInit(): void {
    this.newsFeed$ = this.newsService.getNewsFeed();
  }
}
